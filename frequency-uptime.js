(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.FrequencyUptime = factory();
  }
})(typeof self !== "undefined" ? self : (typeof window !== "undefined" ? window : this), function () {
  "use strict";

  const MS_PER_HOUR = 60 * 60 * 1000;
  const MS_PER_DAY = 24 * MS_PER_HOUR;
  const REGION_KEYS = ["europe", "north-america", "south-america", "oceania", "asia"];
  const KNOWN_MAPS = [
    "Buried City",
    "Dam Battlegrounds",
    "Stella Montis",
    "Spaceport",
    "Pendola Pass",
    "The Blue Gate",
    "Riven Tides"
  ];
  const SCOPE_LABELS = {
    ALL: "All five regions",
    europe: "Europe",
    "north-america": "North America",
    "south-america": "South America",
    oceania: "Oceania",
    asia: "Asia"
  };

  function isFiniteNumber(value) {
    return typeof value === "number" && Number.isFinite(value);
  }

  function parseTimestamp(value) {
    if (value instanceof Date) {
      const timestamp = value.getTime();
      return Number.isFinite(timestamp) ? timestamp : null;
    }
    if (isFiniteNumber(value)) return value;
    if (typeof value !== "string" || value.trim() === "") return null;

    const timestamp = new Date(value).getTime();
    return Number.isFinite(timestamp) ? timestamp : null;
  }

  function getLocalTimeZone() {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "local time";
    } catch (error) {
      return "local time";
    }
  }

  function getValidRegionalRanges(event) {
    const source = event && event.regionTimestamps;
    const ranges = {};
    if (!source || typeof source !== "object") return ranges;

    REGION_KEYS.forEach(regionKey => {
      const pair = source[regionKey];
      if (!Array.isArray(pair) || pair.length !== 2) return;

      const startMs = parseTimestamp(pair[0]);
      const endMs = parseTimestamp(pair[1]);
      if (startMs === null || endMs === null || endMs <= startMs) return;
      ranges[regionKey] = [startMs, endMs];
    });

    return ranges;
  }

  function getSlotKey(event) {
    return [event && event.condition, event && event.map, event && event.startTime]
      .map(value => String(value == null ? "" : value))
      .join("\u001f");
  }

  function mergeDuplicateSlots(first, second) {
    const merged = Object.assign({}, first, second);
    const firstRanges = getValidRegionalRanges(first);
    const secondRanges = getValidRegionalRanges(second);
    const mergedRanges = {};

    REGION_KEYS.forEach(regionKey => {
      if (secondRanges[regionKey]) {
        mergedRanges[regionKey] = secondRanges[regionKey];
      } else if (firstRanges[regionKey]) {
        mergedRanges[regionKey] = firstRanges[regionKey];
      }
    });

    if (Object.keys(mergedRanges).length > 0) {
      merged.regionTimestamps = Object.assign({}, merged.regionTimestamps, mergedRanges);
    }
    return merged;
  }

  function deduplicateSlots(events) {
    const slotsByKey = new Map();
    (Array.isArray(events) ? events : []).forEach(event => {
      if (!event || typeof event !== "object") return;
      const key = getSlotKey(event);
      if (!slotsByKey.has(key)) {
        slotsByKey.set(key, event);
      } else {
        slotsByKey.set(key, mergeDuplicateSlots(slotsByKey.get(key), event));
      }
    });
    return Array.from(slotsByKey.values());
  }

  function normalizeScope(scope) {
    return scope === "ALL" || REGION_KEYS.includes(scope) ? scope : "ALL";
  }

  function getScopeLabel(scope) {
    return SCOPE_LABELS[normalizeScope(scope)];
  }

  function getDateKey(timestamp) {
    const parsedTimestamp = parseTimestamp(timestamp);
    if (parsedTimestamp === null) return null;
    const date = new Date(parsedTimestamp);
    const pad = value => String(value).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function isDateTimeframe(timeframe) {
    return typeof timeframe === "string" && /^DATE:\d{4}-\d{2}-\d{2}$/.test(timeframe);
  }

  function normalizeTimeframe(timeframe) {
    if (["ALL", "TODAY", "WEEK"].includes(timeframe) || isDateTimeframe(timeframe)) {
      return timeframe;
    }
    return "ALL";
  }

  function getDateTimeframeWindow(timeframe, nowMs) {
    const dateKey = timeframe.slice("DATE:".length);
    const [year, month, day] = dateKey.split("-").map(Number);
    const startDate = new Date(year, month - 1, day);
    if (startDate.getFullYear() !== year || startDate.getMonth() !== month - 1 || startDate.getDate() !== day) {
      return null;
    }
    const nextDateStartMs = new Date(year, month - 1, day + 1).getTime();
    return {
      timeframe,
      startMs: startDate.getTime(),
      endMs: Math.min(nowMs, nextDateStartMs - 1)
    };
  }

  function getTimeWindow(timeframe, nowMs) {
    const safeNowMs = isFiniteNumber(nowMs) ? nowMs : Date.now();
    const normalizedTimeframe = normalizeTimeframe(timeframe);

    if (isDateTimeframe(normalizedTimeframe)) {
      return getDateTimeframeWindow(normalizedTimeframe, safeNowMs) || {
        timeframe: "ALL",
        startMs: null,
        endMs: safeNowMs
      };
    }

    if (normalizedTimeframe === "TODAY") {
      const now = new Date(safeNowMs);
      const localStartMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      return {
        timeframe: normalizedTimeframe,
        startMs: localStartMs,
        endMs: safeNowMs
      };
    }

    if (normalizedTimeframe === "WEEK") {
      return {
        timeframe: normalizedTimeframe,
        startMs: safeNowMs - (7 * MS_PER_DAY),
        endMs: safeNowMs
      };
    }

    return {
      timeframe: "ALL",
      startMs: null,
      endMs: safeNowMs
    };
  }

  function getAvailableDateKeys(events, nowMs) {
    const safeNowMs = isFiniteNumber(nowMs) ? nowMs : Date.now();
    const observedDateKeys = [];
    deduplicateSlots(events).forEach(event => {
      const ranges = getValidRegionalRanges(event);
      const starts = Object.keys(ranges).length > 0
        ? Object.values(ranges).map(range => range[0])
        : [parseTimestamp(event.startTime)];
      starts.forEach(startMs => {
        if (startMs !== null && startMs <= safeNowMs) {
          const dateKey = getDateKey(startMs);
          if (dateKey) observedDateKeys.push(dateKey);
        }
      });
    });

    if (observedDateKeys.length === 0) return [];
    const firstDate = observedDateKeys.sort()[0].split("-").map(Number);
    const now = new Date(safeNowMs);
    const firstDateStart = new Date(firstDate[0], firstDate[1] - 1, firstDate[2]);
    const availableDateKeys = [];
    for (const date = new Date(firstDateStart); date <= now; date.setDate(date.getDate() + 1)) {
      availableDateKeys.push(getDateKey(date.getTime()));
    }
    return availableDateKeys;
  }

  function formatDateKey(dateKey) {
    if (typeof dateKey !== "string") return "";
    const [year, month, day] = dateKey.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    if (Number.isNaN(date.getTime())) return dateKey;
    return new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric"
    }).format(date);
  }

  function isInTimeWindow(startMs, timeWindow) {
    if (!isFiniteNumber(startMs)) return false;
    if (timeWindow.startMs !== null && startMs < timeWindow.startMs) return false;
    return startMs <= timeWindow.endMs;
  }

  function getStartedRegionalRanges(event, scope, nowMs) {
    const ranges = getValidRegionalRanges(event);
    const selectedScope = normalizeScope(scope);
    const regionKeys = selectedScope === "ALL" ? REGION_KEYS : [selectedScope];

    return regionKeys
      .filter(regionKey => ranges[regionKey])
      .map(regionKey => ({
        regionKey,
        startMs: ranges[regionKey][0],
        endMs: ranges[regionKey][1]
      }))
      .filter(range => range.startMs <= nowMs);
  }

  function hasStartedInScope(event, scope, nowMs) {
    const safeNowMs = isFiniteNumber(nowMs) ? nowMs : Date.now();
    const ranges = getValidRegionalRanges(event);
    if (Object.keys(ranges).length > 0) {
      return getStartedRegionalRanges(event, scope, safeNowMs).length > 0;
    }

    const globalStartMs = parseTimestamp(event && event.startTime);
    return normalizeScope(scope) === "ALL" && globalStartMs !== null && globalStartMs <= safeNowMs;
  }

  function matchesQuery(event, query) {
    const normalizedQuery = String(query || "").trim().toLowerCase();
    if (!normalizedQuery) return true;
    return [event && event.condition, event && event.map]
      .some(value => String(value || "").toLowerCase().includes(normalizedQuery));
  }

  function addAggregate(map, name, slotCount, regionalCount, hours) {
    const current = map.get(name) || {
      name,
      rotationSlots: 0,
      regionalInstances: 0,
      serverHours: 0
    };
    current.rotationSlots += slotCount;
    current.regionalInstances += regionalCount;
    current.serverHours += hours;
    map.set(name, current);
  }

  function finalizeAggregates(map, totalSlots) {
    return Array.from(map.values())
      .map(entry => Object.assign({}, entry, {
        share: totalSlots > 0 ? entry.rotationSlots / totalSlots : 0
      }))
      .sort((a, b) => b.rotationSlots - a.rotationSlots || a.name.localeCompare(b.name));
  }

  function buildFrequencyView(events, options) {
    const settings = options || {};
    const scope = normalizeScope(settings.scope);
    const nowMs = isFiniteNumber(settings.nowMs) ? settings.nowMs : Date.now();
    const timeWindow = getTimeWindow(settings.timeframe || "ALL", nowMs);
    const query = settings.query || "";
    const conditionAggregates = new Map();
    const mapAggregates = new Map();
    const selectedRecords = [];
    const partialRecords = [];
    let rotationSlots = 0;
    let regionalInstances = 0;
    let serverHours = 0;
    let unscopedSlots = 0;
    let actualStartMs = null;

    deduplicateSlots(events)
      .filter(event => matchesQuery(event, query))
      .forEach(event => {
        const validRanges = getValidRegionalRanges(event);
        const validRegionKeys = Object.keys(validRanges);
        const isUnscoped = validRegionKeys.length === 0;
        const isPartial = validRegionKeys.length > 0 && validRegionKeys.length < REGION_KEYS.length;
        const allStartedRanges = getStartedRegionalRanges(event, "ALL", nowMs)
          .filter(range => isInTimeWindow(range.startMs, timeWindow));
        const globalStartMs = parseTimestamp(event.startTime);
        const globalStartInWindow = globalStartMs !== null &&
          globalStartMs <= nowMs && isInTimeWindow(globalStartMs, timeWindow);
        const qualityRecordIsInWindow = allStartedRanges.length > 0 || (isUnscoped && globalStartInWindow);

        if (!qualityRecordIsInWindow) return;
        if (isUnscoped) {
          unscopedSlots += 1;
        } else if (isPartial) {
          partialRecords.push(event);
        }

        let startedRanges = getStartedRegionalRanges(event, scope, nowMs)
          .filter(range => isInTimeWindow(range.startMs, timeWindow));
        let slotStartMs = startedRanges.length > 0
          ? Math.min(...startedRanges.map(range => range.startMs))
          : null;
        let includedAsUnscoped = false;

        if (scope === "ALL" && isUnscoped && globalStartInWindow) {
          includedAsUnscoped = true;
          slotStartMs = globalStartMs;
          startedRanges = [];
        }

        if (startedRanges.length === 0 && !includedAsUnscoped) return;

        const condition = event.condition || "Unknown condition";
        const map = event.map || "Unknown map";
        const rangeHours = startedRanges.reduce((sum, range) => {
          return sum + ((range.endMs - range.startMs) / MS_PER_HOUR);
        }, 0);
        const currentRegionalInstances = startedRanges.length;

        rotationSlots += 1;
        regionalInstances += currentRegionalInstances;
        serverHours += rangeHours;
        actualStartMs = actualStartMs === null ? slotStartMs : Math.min(actualStartMs, slotStartMs);
        addAggregate(conditionAggregates, condition, 1, currentRegionalInstances, rangeHours);
        addAggregate(mapAggregates, map, 1, currentRegionalInstances, rangeHours);
        selectedRecords.push({
          event,
          slotStartMs,
          regionalInstances: currentRegionalInstances,
          serverHours: rangeHours,
          unscoped: includedAsUnscoped
        });
      });

    const actualTimeWindow = Object.assign({}, timeWindow, {
      startMs: timeWindow.startMs === null ? actualStartMs : timeWindow.startMs
    });

    return {
      scope,
      scopeLabel: getScopeLabel(scope),
      timezone: getLocalTimeZone(),
      timeframe: timeWindow.timeframe,
      timeWindow: actualTimeWindow,
      requestedTimeWindow: timeWindow,
      rotationSlots,
      regionalInstances,
      serverHours,
      maps: finalizeAggregates(mapAggregates, rotationSlots),
      conditions: finalizeAggregates(conditionAggregates, rotationSlots),
      unscopedSlots,
      incompleteRegionalData: partialRecords.length,
      partialRegionalSlots: partialRecords,
      records: selectedRecords,
      empty: rotationSlots === 0
    };
  }

  function formatLocalDateTime(timestamp, options) {
    const parsedTimestamp = parseTimestamp(timestamp);
    if (parsedTimestamp === null) return "—";
    const formatOptions = Object.assign({ dateStyle: "medium", timeStyle: "short" }, options || {});
    return new Intl.DateTimeFormat(undefined, formatOptions).format(new Date(parsedTimestamp));
  }

  function buildRotationIntelligence(events, options) {
    const targetCondition = (options && options.condition) || "";
    const nowMs = isFiniteNumber(options && options.nowMs) ? options.nowMs : Date.now();
    const timeframe = (options && options.timeframe) || "ALL";
    const scope = (options && options.scope) || "ALL";
    const query = (options && options.query) || "";

    const view = buildFrequencyView(events, { scope, timeframe, query, nowMs });
    const records = view.records || [];

    const slotsByStartTime = new Map();
    records.forEach(rec => {
      const st = rec.event.startTime;
      if (!slotsByStartTime.has(st)) {
        slotsByStartTime.set(st, []);
      }
      slotsByStartTime.get(st).push(rec.event);
    });

    const targetSlots = records
      .map(r => r.event)
      .filter(e => e.condition === targetCondition);

    const hasData = targetSlots.length > 0;

    // 1. Map Breakdown
    const mapCounts = {};
    const mapLastSeen = {};
    const mapActiveNow = {};

    targetSlots.forEach(slot => {
      const map = slot.map;
      mapCounts[map] = (mapCounts[map] || 0) + 1;
      const stMs = parseTimestamp(slot.startTime) || 0;
      const etMs = parseTimestamp(slot.endTime) || (stMs + MS_PER_HOUR);
      if (!mapLastSeen[map] || stMs > mapLastSeen[map].timestamp) {
        mapLastSeen[map] = {
          timestamp: stMs,
          endTimestamp: etMs,
          formatted: formatLocalDateTime(stMs)
        };
      }
      if (stMs <= nowMs && nowMs < etMs) {
        mapActiveNow[map] = true;
      }
    });

    const mapBreakdown = Object.keys(mapCounts)
      .map(map => {
        const count = mapCounts[map];
        const percentage = targetSlots.length > 0 ? (count / targetSlots.length) * 100 : 0;
        return {
          map,
          count,
          percentage: Math.round(percentage * 10) / 10,
          lastSeen: mapLastSeen[map],
          isActive: !!mapActiveNow[map]
        };
      })
      .sort((a, b) => b.count - a.count);

    // 2. Status & Downtime / Cooldown Tracker
    let isActiveNow = false;
    const activeMaps = [];
    let remainingMinutes = 0;
    let lastSeenTimestamp = null;
    let lastSeenStartMs = null;

    targetSlots.forEach(slot => {
      const stMs = parseTimestamp(slot.startTime) || 0;
      const etMs = parseTimestamp(slot.endTime) || (stMs + MS_PER_HOUR);
      if (stMs <= nowMs && nowMs < etMs) {
        isActiveNow = true;
        if (!activeMaps.includes(slot.map)) activeMaps.push(slot.map);
        remainingMinutes = Math.max(remainingMinutes, Math.round((etMs - nowMs) / 60000));
      }
      if (lastSeenTimestamp === null || etMs > lastSeenTimestamp) {
        lastSeenTimestamp = etMs;
        lastSeenStartMs = stMs;
      }
    });

    let downtimeMs = 0;
    let downtimeHours = 0;
    let downtimeMinutes = 0;

    if (isActiveNow) {
      downtimeMs = 0;
    } else if (lastSeenTimestamp !== null) {
      downtimeMs = Math.max(0, nowMs - lastSeenTimestamp);
      downtimeHours = Math.floor(downtimeMs / MS_PER_HOUR);
      downtimeMinutes = Math.floor((downtimeMs % MS_PER_HOUR) / (60 * 1000));
    }

    // 3. Cadence & Gap Analysis (Rhythm between rotations)
    const uniqueStartTimes = Array.from(new Set(targetSlots.map(s => parseTimestamp(s.startTime))))
      .filter(t => t !== null)
      .sort((a, b) => a - b);

    const gapsHours = [];
    for (let i = 1; i < uniqueStartTimes.length; i++) {
      const diffHours = (uniqueStartTimes[i] - uniqueStartTimes[i - 1]) / MS_PER_HOUR;
      gapsHours.push(diffHours);
    }

    const rawAvgInterval = gapsHours.length > 0 ? (gapsHours.reduce((a, b) => a + b, 0) / gapsHours.length) : 0;
    const avgIntervalHours = Math.round(rawAvgInterval * 10) / 10;
    const minIntervalHours = gapsHours.length > 0 ? Math.round(Math.min(...gapsHours) * 10) / 10 : 0;
    const maxIntervalHours = gapsHours.length > 0 ? Math.round(Math.max(...gapsHours) * 10) / 10 : 0;
    const avgPauseHours = Math.max(0, Math.round((rawAvgInterval - 1.0) * 10) / 10);

    // 4. Continuous In-Rotation Streaks (Runs) & Out-of-Rotation Downtime Gaps
    const runs = [];
    if (uniqueStartTimes.length > 0) {
      let runStart = uniqueStartTimes[0];
      let runEnd = runStart + MS_PER_HOUR;
      let runMaps = new Set();
      targetSlots.filter(s => parseTimestamp(s.startTime) === runStart).forEach(s => runMaps.add(s.map));

      for (let i = 1; i < uniqueStartTimes.length; i++) {
        const t = uniqueStartTimes[i];
        if (t === runEnd) {
          runEnd = t + MS_PER_HOUR;
          targetSlots.filter(s => parseTimestamp(s.startTime) === t).forEach(s => runMaps.add(s.map));
        } else {
          runs.push({
            startMs: runStart,
            endMs: runEnd,
            durationHours: Math.round(((runEnd - runStart) / MS_PER_HOUR) * 10) / 10,
            maps: Array.from(runMaps),
            startFormatted: formatLocalDateTime(runStart),
            endFormatted: formatLocalDateTime(runEnd)
          });
          runStart = t;
          runEnd = t + MS_PER_HOUR;
          runMaps = new Set();
          targetSlots.filter(s => parseTimestamp(s.startTime) === t).forEach(s => runMaps.add(s.map));
        }
      }
      runs.push({
        startMs: runStart,
        endMs: runEnd,
        durationHours: Math.round(((runEnd - runStart) / MS_PER_HOUR) * 10) / 10,
        maps: Array.from(runMaps),
        startFormatted: formatLocalDateTime(runStart),
        endFormatted: formatLocalDateTime(runEnd)
      });
    }

    const runDurations = runs.map(r => r.durationHours);
    const avgInRotationHours = runDurations.length > 0 ? Math.round((runDurations.reduce((a, b) => a + b, 0) / runDurations.length) * 10) / 10 : 0;
    const maxInRotationHours = runDurations.length > 0 ? Math.round(Math.max(...runDurations) * 10) / 10 : 0;

    const downtimeGaps = [];
    const cycles = [];
    for (let i = 0; i < runs.length - 1; i++) {
      const gapHours = Math.round(((runs[i + 1].startMs - runs[i].endMs) / MS_PER_HOUR) * 10) / 10;
      downtimeGaps.push(gapHours);
      cycles.push({
        run: runs[i],
        gapHoursAfter: gapHours
      });
    }
    if (runs.length > 0) {
      cycles.push({
        run: runs[runs.length - 1],
        gapHoursAfter: isActiveNow ? 0 : Math.round((downtimeMs / MS_PER_HOUR) * 10) / 10
      });
    }

    const avgOutRotationHours = downtimeGaps.length > 0 ? Math.round((downtimeGaps.reduce((a, b) => a + b, 0) / downtimeGaps.length) * 10) / 10 : 0;
    const minOutRotationHours = downtimeGaps.length > 0 ? Math.round(Math.min(...downtimeGaps) * 10) / 10 : 0;
    const maxOutRotationHours = downtimeGaps.length > 0 ? Math.round(Math.max(...downtimeGaps) * 10) / 10 : 0;

    // 5. Global Times Up Ranking vs Other Events
    const allCondCounts = {};
    records.forEach(r => {
      const c = r.event.condition;
      if (c) allCondCounts[c] = (allCondCounts[c] || 0) + 1;
    });
    const totalRecordsCount = records.length || 1;
    const allEventsComparison = Object.keys(allCondCounts).map(cond => {
      const timesUp = allCondCounts[cond];
      const sharePct = Math.round((timesUp / totalRecordsCount) * 1000) / 10;
      const diffVsTarget = timesUp - targetSlots.length;
      return {
        condition: cond,
        timesUp,
        sharePct,
        diffVsTarget,
        isTarget: cond === targetCondition
      };
    }).sort((a, b) => b.timesUp - a.timesUp);

    allEventsComparison.forEach((item, idx) => {
      item.rank = idx + 1;
    });

    const targetRankIndex = allEventsComparison.findIndex(e => e.condition === targetCondition);
    const targetRank = targetRankIndex !== -1 ? targetRankIndex + 1 : 0;
    const totalConditionsCount = allEventsComparison.length;

    // 6. Concurrency Analysis (Which conditions ran simultaneously with targetCondition)
    const concurrentCounts = {};
    const sharedSlotsMap = {};

    slotsByStartTime.forEach((eventsInHour, startTimeKey) => {
      const targetEventsInHour = eventsInHour.filter(e => e.condition === targetCondition);
      if (targetEventsInHour.length === 0) return;

      const otherEventsInHour = eventsInHour.filter(e => e.condition && e.condition !== targetCondition);
      const seenOtherInThisHour = new Set();

      otherEventsInHour.forEach(otherEvent => {
        const otherCond = otherEvent.condition;
        if (!seenOtherInThisHour.has(otherCond)) {
          seenOtherInThisHour.add(otherCond);
          concurrentCounts[otherCond] = (concurrentCounts[otherCond] || 0) + 1;
        }
        if (!sharedSlotsMap[otherCond]) sharedSlotsMap[otherCond] = [];
        targetEventsInHour.forEach(te => {
          sharedSlotsMap[otherCond].push({
            startTime: startTimeKey,
            targetMap: te.map,
            otherMap: otherEvent.map
          });
        });
      });
    });

    const concurrentConditions = Object.keys(concurrentCounts)
      .map(otherCond => {
        const sharedSlots = concurrentCounts[otherCond];
        const percentage = uniqueStartTimes.length > 0 ? (sharedSlots / uniqueStartTimes.length) * 100 : 0;
        return {
          condition: otherCond,
          sharedSlots,
          percentage: Math.round(percentage * 10) / 10,
          pairSlots: sharedSlotsMap[otherCond] || []
        };
      })
      .sort((a, b) => b.sharedSlots - a.sharedSlots);

    // 7. Time of Day Analysis (24-Hour Distribution)
    const hourlyCounts = new Array(24).fill(0);
    uniqueStartTimes.forEach(t => {
      const h = new Date(t).getHours();
      if (h >= 0 && h < 24) {
        hourlyCounts[h]++;
      }
    });
    let peakHour = 0;
    let peakHourCount = 0;
    hourlyCounts.forEach((cnt, h) => {
      if (cnt > peakHourCount) {
        peakHourCount = cnt;
        peakHour = h;
      }
    });

    // 8. Dormant / Excluded Maps (Where condition never spawns)
    const activeMapsSet = new Set(Object.keys(mapCounts));
    const allObservedMaps = Array.from(new Set([
      ...KNOWN_MAPS,
      ...(Array.isArray(events) ? events : []).map(event => event && event.map).filter(Boolean)
    ]));
    const dormantMaps = allObservedMaps.filter(m => !activeMapsSet.has(m));

    // 9. Key Lifecycle Summaries
    const minInRotationHours = runDurations.length > 0 ? Math.round(Math.min(...runDurations) * 10) / 10 : 0;
    const avgCycleHours = Math.round((avgInRotationHours + avgOutRotationHours) * 10) / 10;
    const totalServerHours = slotsByStartTime.size || 1;
    const presenceRate = Math.round((uniqueStartTimes.length / totalServerHours) * 1000) / 10;
    const topMap = mapBreakdown.length > 0 ? mapBreakdown[0] : null;
    const targetComparison = allEventsComparison.find(e => e.isTarget);
    const sharePct = targetComparison ? targetComparison.sharePct : 0;

    return {
      targetCondition,
      hasData,
      totalSlots: targetSlots.length,
      timesUp: targetSlots.length,
      uniqueHours: uniqueStartTimes.length,
      targetRank,
      totalConditionsCount,
      sharePct,
      presenceRate,
      allEventsComparison,
      isActiveNow,
      activeMaps,
      remainingMinutes,
      lastSeenTimestamp,
      lastSeenStartMs,
      lastSeenFormatted: lastSeenStartMs !== null ? formatLocalDateTime(lastSeenStartMs) : "—",
      downtimeMs,
      downtimeHours,
      downtimeMinutes,
      avgIntervalHours,
      avgPauseHours,
      minIntervalHours,
      maxIntervalHours,
      runs,
      avgInRotationHours,
      minInRotationHours,
      maxInRotationHours,
      downtimeGaps,
      avgOutRotationHours,
      minOutRotationHours,
      maxOutRotationHours,
      avgCycleHours,
      cycles,
      mapBreakdown,
      dormantMaps,
      topMap,
      concurrentConditions,
      hourlyCounts,
      peakHour,
      peakHourCount,
      totalUniqueHours: slotsByStartTime.size
    };
  }

  function buildConcurrencyMatrix(events, options) {
    const nowMs = isFiniteNumber(options && options.nowMs) ? options.nowMs : Date.now();
    const timeframe = (options && options.timeframe) || "ALL";
    const scope = (options && options.scope) || "ALL";
    const query = (options && options.query) || "";

    const view = buildFrequencyView(events, { scope, timeframe, query, nowMs });
    const records = view.records || [];

    const slotsByStartTime = new Map();
    const condCounts = {};

    records.forEach(rec => {
      const st = rec.event.startTime;
      if (!slotsByStartTime.has(st)) slotsByStartTime.set(st, []);
      slotsByStartTime.get(st).push(rec.event);
      condCounts[rec.event.condition] = (condCounts[rec.event.condition] || 0) + 1;
    });

    const pairCounts = new Map();
    const pairMapBreakdown = new Map();

    slotsByStartTime.forEach((eventsInHour, startTime) => {
      const condSet = new Set(eventsInHour.map(e => e.condition));
      const condList = Array.from(condSet);

      for (let i = 0; i < condList.length; i++) {
        for (let j = 0; j < condList.length; j++) {
          if (i === j) continue;
          const c1 = condList[i];
          const c2 = condList[j];
          const key = `${c1}\u001f${c2}`;
          pairCounts.set(key, (pairCounts.get(key) || 0) + 1);

          const e1List = eventsInHour.filter(e => e.condition === c1);
          const e2List = eventsInHour.filter(e => e.condition === c2);
          if (!pairMapBreakdown.has(key)) pairMapBreakdown.set(key, {});
          const breakdown = pairMapBreakdown.get(key);
          e1List.forEach(e1 => {
            e2List.forEach(e2 => {
              const mapPair = `${e1.map} + ${e2.map}`;
              breakdown[mapPair] = (breakdown[mapPair] || 0) + 1;
            });
          });
        }
      }
    });

    const activeConditions = Object.keys(condCounts).sort((a, b) => condCounts[b] - condCounts[a]);

    return {
      totalHours: slotsByStartTime.size,
      activeConditions,
      getPairCount: (c1, c2) => pairCounts.get(`${c1}\u001f${c2}`) || 0,
      getPairMapBreakdown: (c1, c2) => pairMapBreakdown.get(`${c1}\u001f${c2}`) || {}
    };
  }

  function compareEvents(events, condA, condB, options) {
    const nowMs = isFiniteNumber(options && options.nowMs) ? options.nowMs : Date.now();
    const timeframe = (options && options.timeframe) || "ALL";
    const query = (options && options.query) || "";

    const intelA = buildRotationIntelligence(events, { condition: condA, nowMs, timeframe, query, scope: "ALL" });
    const intelB = buildRotationIntelligence(events, { condition: condB, nowMs, timeframe, query, scope: "ALL" });
    const matrix = buildConcurrencyMatrix(events, { nowMs, timeframe, query, scope: "ALL" });

    const bothCount = matrix.getPairCount(condA, condB);
    const onlyACount = Math.max(0, intelA.uniqueHours - bothCount);
    const onlyBCount = Math.max(0, intelB.uniqueHours - bothCount);
    const totalHours = intelA.totalUniqueHours || 1;

    const allMaps = new Set();
    intelA.mapBreakdown.forEach(m => allMaps.add(m.map));
    intelB.mapBreakdown.forEach(m => allMaps.add(m.map));

    const mapComparisons = Array.from(allMaps).sort().map(map => {
      const itemA = intelA.mapBreakdown.find(m => m.map === map) || { count: 0, percentage: 0 };
      const itemB = intelB.mapBreakdown.find(m => m.map === map) || { count: 0, percentage: 0 };
      return {
        map,
        countA: itemA.count,
        pctA: itemA.percentage,
        countB: itemB.count,
        pctB: itemB.percentage,
        diff: itemA.count - itemB.count
      };
    }).sort((a, b) => (b.countA + b.countB) - (a.countA + a.countB));

    const diffSlots = intelA.totalSlots - intelB.totalSlots;
    const diffHours = intelA.uniqueHours - intelB.uniqueHours;

    return {
      condA,
      condB,
      intelA,
      intelB,
      diffSlots,
      diffHours,
      bothCount,
      onlyACount,
      onlyBCount,
      totalHours,
      presenceRateA: totalHours > 0 ? Math.round((intelA.uniqueHours / totalHours) * 1000) / 10 : 0,
      presenceRateB: totalHours > 0 ? Math.round((intelB.uniqueHours / totalHours) * 1000) / 10 : 0,
      mapComparisons
    };
  }

  function compareMaps(events, mapA, mapB, options) {
    const nowMs = isFiniteNumber(options && options.nowMs) ? options.nowMs : Date.now();
    const timeframe = (options && options.timeframe) || "ALL";
    const query = (options && options.query) || "";

    const view = buildFrequencyView(events, { scope: "ALL", timeframe, query, nowMs });
    const records = (view.records || []).map(r => r.event);

    const slotsA = records.filter(e => e.map === mapA);
    const slotsB = records.filter(e => e.map === mapB);

    const condsA = {};
    const activeCondsA = [];
    slotsA.forEach(e => {
      condsA[e.condition] = (condsA[e.condition] || 0) + 1;
      const st = parseTimestamp(e.startTime) || 0;
      const et = parseTimestamp(e.endTime) || (st + MS_PER_HOUR);
      if (st <= nowMs && nowMs < et && !activeCondsA.includes(e.condition)) {
        activeCondsA.push(e.condition);
      }
    });

    const condsB = {};
    const activeCondsB = [];
    slotsB.forEach(e => {
      condsB[e.condition] = (condsB[e.condition] || 0) + 1;
      const st = parseTimestamp(e.startTime) || 0;
      const et = parseTimestamp(e.endTime) || (st + MS_PER_HOUR);
      if (st <= nowMs && nowMs < et && !activeCondsB.includes(e.condition)) {
        activeCondsB.push(e.condition);
      }
    });

    const allConds = new Set();
    Object.keys(condsA).forEach(c => allConds.add(c));
    Object.keys(condsB).forEach(c => allConds.add(c));

    const commonConditions = [];
    const onlyMapAConditions = [];
    const onlyMapBConditions = [];

    allConds.forEach(c => {
      if (condsA[c] && condsB[c]) commonConditions.push(c);
      else if (condsA[c]) onlyMapAConditions.push(c);
      else onlyMapBConditions.push(c);
    });

    const conditionComparisons = Array.from(allConds).map(cond => {
      const countA = condsA[cond] || 0;
      const countB = condsB[cond] || 0;
      return {
        condition: cond,
        countA,
        pctA: slotsA.length > 0 ? Math.round((countA / slotsA.length) * 1000) / 10 : 0,
        countB,
        pctB: slotsB.length > 0 ? Math.round((countB / slotsB.length) * 1000) / 10 : 0,
        total: countA + countB
      };
    }).sort((a, b) => b.total - a.total);

    const diffSlots = slotsA.length - slotsB.length;

    return {
      mapA: {
        name: mapA,
        totalSlots: slotsA.length,
        condCount: Object.keys(condsA).length,
        activeConditions: activeCondsA,
        isActiveNow: activeCondsA.length > 0
      },
      mapB: {
        name: mapB,
        totalSlots: slotsB.length,
        condCount: Object.keys(condsB).length,
        activeConditions: activeCondsB,
        isActiveNow: activeCondsB.length > 0
      },
      diffSlots,
      commonConditions,
      onlyMapAConditions,
      onlyMapBConditions,
      conditionComparisons
    };
  }

  return {
    MS_PER_HOUR,
    REGION_KEYS: REGION_KEYS.slice(),
    KNOWN_MAPS: KNOWN_MAPS.slice(),
    SCOPE_LABELS: Object.assign({}, SCOPE_LABELS),
    parseTimestamp,
    getLocalTimeZone,
    getValidRegionalRanges,
    getSlotKey,
    deduplicateSlots,
    getDateKey,
    getAvailableDateKeys,
    formatDateKey,
    getTimeWindow,
    getStartedRegionalRanges,
    hasStartedInScope,
    buildFrequencyView,
    buildRotationIntelligence,
    buildConcurrencyMatrix,
    compareEvents,
    compareMaps,
    formatLocalDateTime
  };
});
