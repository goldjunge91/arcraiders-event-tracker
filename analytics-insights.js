(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.AnalyticsInsights = factory();
  }
})(typeof self !== "undefined" ? self : (typeof window !== "undefined" ? window : this), function () {
  "use strict";

  const MS_PER_HOUR = 60 * 60 * 1000;

  /**
   * Parse an ISO-like timestamp string as UTC milliseconds if no timezone is specified.
   */
  function parseUtcTimestamp(value) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value !== "string" || value.trim() === "") return null;
    const trimmed = value.trim().replace(" ", "T");
    const hasTz = /([zZ]|[+-]\d{2}:?\d{2})$/.test(trimmed);
    const iso = hasTz ? trimmed : `${trimmed}Z`;
    const ms = Date.parse(iso);
    return Number.isFinite(ms) ? ms : null;
  }

  /**
   * Parse CSV text from data/events_analytics.csv into normalized event objects
   * compatible with rawEvents.
   */
  function parseAnalyticsCsv(csvText, conditionIcons) {
    if (typeof csvText !== "string" || !csvText.trim()) return [];
    const lines = csvText.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
    if (lines.length < 2) return [];

    const headers = lines[0].split(",").map(h => h.trim());
    const idx = {};
    headers.forEach((h, i) => { idx[h] = i; });

    const required = ["condition", "map", "start_time_utc", "end_time_utc"];
    if (required.some(col => idx[col] === undefined)) return [];

    const icons = conditionIcons || {};
    const events = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      const cols = line.split(",");
      if (cols.length < headers.length) continue;

      const condition = (cols[idx.condition] || "").trim();
      const map = (cols[idx.map] || "").trim();
      const startUtcRaw = (cols[idx.start_time_utc] || "").trim();
      const endUtcRaw = (cols[idx.end_time_utc] || "").trim();
      if (!condition || !map || !startUtcRaw || !endUtcRaw) continue;

      const startTime = startUtcRaw.replace(" ", "T");
      const endTime = endUtcRaw.replace(" ", "T");
      const startMs = parseUtcTimestamp(startTime);
      const endMs = parseUtcTimestamp(endTime);
      if (startMs === null || endMs === null) continue;

      const durationMinutes = Number(cols[idx.duration_minutes]) || Math.round((endMs - startMs) / 60000) || 60;
      const slug = condition.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

      events.push({
        condition,
        map,
        startTime,
        endTime,
        durationMinutes,
        icon: icons[condition] || "",
        slug,
        url: `https://arcraiders.com/de/map-conditions/${slug}`,
        regionTimestamps: {
          europe: [startMs, endMs],
          "north-america": [startMs, endMs],
          "south-america": [startMs, endMs],
          oceania: [startMs, endMs],
          asia: [startMs, endMs]
        },
        _source: "csv"
      });
    }

    return events;
  }

  /**
   * Merge primary events (e.g. events.json / EMBEDDED_DATASET) with supplemental CSV events
   * without overwriting richer regional timestamp records.
   */
  function mergeEventSources(primaryEvents, supplementalEvents) {
    const byKey = new Map();
    const makeKey = e => `${e.condition}|${e.map}|${String(e.startTime || "").slice(0, 19)}`;

    (supplementalEvents || []).forEach(e => {
      if (e && e.condition && e.map && e.startTime) {
        byKey.set(makeKey(e), e);
      }
    });

    (primaryEvents || []).forEach(e => {
      if (e && e.condition && e.map && e.startTime) {
        byKey.set(makeKey(e), e);
      }
    });

    return Array.from(byKey.values());
  }

  function formatDurationHours(hours, decimals) {
    if (hours === null || hours === undefined || !Number.isFinite(hours)) return "—";
    const dec = typeof decimals === "number" ? decimals : 0;
    if (hours < 24) {
      return `${hours.toFixed(dec)}h`;
    }
    let d = Math.floor(hours / 24);
    let h = Math.round(hours % 24);
    if (h === 24) {
      d += 1;
      h = 0;
    }
    return h > 0 ? `${d}d ${h}h` : `${d}d`;
  }

  function classifyRhythmProfile(avgCooldownHours, maxGapHours, topGaps) {
    if (avgCooldownHours === null) {
      return { id: "single", label: "Single Occurrence", short: "Single", accent: "slate", description: "Only one recorded slot in the selected timeframe." };
    }
    if (avgCooldownHours <= 2.0) {
      return { id: "ultra-fast", label: "Ultra-Fast (1–2h)", short: "1–2h", accent: "amber", description: "Runs almost continuously or every other hour." };
    }
    if (avgCooldownHours <= 3.6) {
      const dom = topGaps && topGaps[0] ? topGaps[0].gapHours : null;
      const label = dom === 3 ? "Core Cycle (3h)" : "Core Cycle (2–3h)";
      return { id: "core-cycle", label, short: dom ? `${dom}h Cycle` : "2–3h", accent: "emerald", description: "Consistent core rotation every 2–3 hours." };
    }
    if (avgCooldownHours <= 5.5) {
      return { id: "medium-cycle", label: "Medium Cycle (3–5h)", short: "3–5h", accent: "sky", description: "Regular medium-interval rotation every 3–5 hours." };
    }
    if (avgCooldownHours <= 14.0) {
      return { id: "wave-cluster", label: "Wave / Cluster", short: "Waves", accent: "purple", description: "Appears in active 2–4h bursts separated by multi-hour or multi-day breaks." };
    }
    return { id: "daily-rare", label: "Daily / Rare (16h+)", short: "Daily/Rare", accent: "rose", description: "Rare high-cooldown condition (~1× per day or less)." };
  }

  /**
   * Build comprehensive analytics and human-readable insights for a list of events.
   */
  function buildAnalyticsReport(events, options) {
    const opts = options || {};
    const useUtc = Boolean(opts.useUtc);
    const items = Array.isArray(events) ? events : [];

    if (items.length === 0) {
      return {
        totalEvents: 0,
        uniqueHours: 0,
        uniqueDays: 0,
        avgPerHour: 0,
        avgPerDay: 0,
        dateRange: null,
        conditions: [],
        rhythmGroups: [],
        outOfRotationList: [],
        topPairings: [],
        multiMapBiases: [],
        maps: [],
        heatmap: { conditions: [], maps: [], cells: {}, maxCell: 0 },
        hourlyDistribution: Array.from({ length: 24 }, (_, h) => ({ hour: h, count: 0 })),
        dailyTrend: [],
        trends: null,
        weekdayDistribution: [],
        concurrencyDistribution: [],
        peakConcurrency: { count: 0, slot: null, conditions: [] },
        exclusivities: [],
        insights: []
      };
    }

    const condCounts = new Map();
    const condMaps = new Map();
    const condMapCounts = new Map();
    const condTimestamps = new Map();
    const condDates = new Map();
    const mapCounts = new Map();
    const mapCondCounts = new Map();
    const cellCounts = new Map();
    const hourSlotEvents = new Map();
    const hourOfDayCounts = new Array(24).fill(0);
    const dayCounts = new Map();
    const dayConds = new Map();
    const weekdayCounts = new Map();
    const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    let minMs = Infinity;
    let maxMs = -Infinity;

    items.forEach(e => {
      const cond = e.condition || "Unknown";
      const map = e.map || "Unknown";
      const startMs = parseUtcTimestamp(e.startTime);

      condCounts.set(cond, (condCounts.get(cond) || 0) + 1);
      if (!condMaps.has(cond)) condMaps.set(cond, new Set());
      condMaps.get(cond).add(map);
      if (!condMapCounts.has(cond)) condMapCounts.set(cond, new Map());
      const cmc = condMapCounts.get(cond);
      cmc.set(map, (cmc.get(map) || 0) + 1);

      mapCounts.set(map, (mapCounts.get(map) || 0) + 1);
      if (!mapCondCounts.has(map)) mapCondCounts.set(map, new Map());
      const mc = mapCondCounts.get(map);
      mc.set(cond, (mc.get(cond) || 0) + 1);

      const cellKey = `${cond}|||${map}`;
      cellCounts.set(cellKey, (cellCounts.get(cellKey) || 0) + 1);

      if (startMs !== null) {
        if (startMs < minMs) minMs = startMs;
        if (startMs > maxMs) maxMs = startMs;

        if (!condTimestamps.has(cond)) condTimestamps.set(cond, []);
        condTimestamps.get(cond).push(startMs);

        const hourBucket = Math.floor(startMs / MS_PER_HOUR) * MS_PER_HOUR;
        if (!hourSlotEvents.has(hourBucket)) hourSlotEvents.set(hourBucket, []);
        hourSlotEvents.get(hourBucket).push({ condition: cond, map });

        const d = new Date(startMs);
        const hourVal = useUtc ? d.getUTCHours() : d.getHours();
        hourOfDayCounts[hourVal] += 1;

        const year = useUtc ? d.getUTCFullYear() : d.getFullYear();
        const month = String((useUtc ? d.getUTCMonth() : d.getMonth()) + 1).padStart(2, "0");
        const day = String(useUtc ? d.getUTCDate() : d.getDate()).padStart(2, "0");
        const dayKey = `${year}-${month}-${day}`;
        dayCounts.set(dayKey, (dayCounts.get(dayKey) || 0) + 1);
        if (!dayConds.has(dayKey)) dayConds.set(dayKey, new Set());
        dayConds.get(dayKey).add(cond);
        if (!condDates.has(cond)) condDates.set(cond, []);
        condDates.get(cond).push(dayKey);

        const wd = weekdayNames[useUtc ? d.getUTCDay() : d.getDay()];
        weekdayCounts.set(wd, (weekdayCounts.get(wd) || 0) + 1);
      }
    });

    const totalEvents = items.length;
    const uniqueHours = hourSlotEvents.size;
    const uniqueDays = dayCounts.size;
    const avgPerHour = uniqueHours > 0 ? totalEvents / uniqueHours : 0;
    const avgPerDay = uniqueDays > 0 ? totalEvents / uniqueDays : 0;

    // Build condition stats including cooldowns
    const conditions = Array.from(condCounts.entries()).map(([condition, count]) => {
      const tsList = (condTimestamps.get(condition) || []).slice().sort((a, b) => a - b);
      // Deduplicate identical start hours when calculating condition-level cooldowns
      const uniqueCondHours = [];
      tsList.forEach(ts => {
        if (uniqueCondHours.length === 0 || ts - uniqueCondHours[uniqueCondHours.length - 1] > 0) {
          uniqueCondHours.push(ts);
        }
      });

      const gaps = [];
      const gapFreq = new Map();
      for (let i = 1; i < uniqueCondHours.length; i++) {
        const g = Math.round((uniqueCondHours[i] - uniqueCondHours[i - 1]) / MS_PER_HOUR);
        gaps.push(g);
        gapFreq.set(g, (gapFreq.get(g) || 0) + 1);
      }

      const topGaps = Array.from(gapFreq.entries())
        .map(([gapHours, occurrences]) => ({
          gapHours,
          occurrences,
          sharePct: gaps.length > 0 ? (occurrences / gaps.length) * 100 : 0
        }))
        .sort((a, b) => b.occurrences - a.occurrences || a.gapHours - b.gapHours)
        .slice(0, 3);

      const avgCooldownHours = gaps.length > 0 ? gaps.reduce((s, v) => s + v, 0) / gaps.length : null;
      const minGapHours = gaps.length > 0 ? Math.min(...gaps) : null;
      const maxGapHours = gaps.length > 0 ? Math.max(...gaps) : null;
      const dominantGapHours = topGaps.length > 0 ? topGaps[0].gapHours : null;
      const rhythmProfile = classifyRhythmProfile(avgCooldownHours, maxGapHours, topGaps);
      const mapsSet = condMaps.get(condition) || new Set();
      const cmc = condMapCounts.get(condition) || new Map();
      const mapDist = Array.from(cmc.entries())
        .map(([mapName, mapCnt]) => ({ map: mapName, count: mapCnt, pct: (mapCnt / count) * 100 }))
        .sort((a, b) => b.count - a.count);
      const topMap = mapDist[0] || null;
      const lowMap = mapDist.length > 1 ? mapDist[mapDist.length - 1] : null;
      const datesList = (condDates.get(condition) || []).slice().sort();
      const firstDate = datesList[0] || null;
      const lastDate = datesList[datesList.length - 1] || null;
      const activeDays = new Set(datesList).size;
      const ratePerActiveDay = activeDays > 0 ? count / activeDays : count;
      const backToBackCount = gapFreq.get(1) || 0;
      const backToBackPct = gaps.length > 0 ? (backToBackCount / gaps.length) * 100 : 0;
      const lastSeenMs = uniqueCondHours.length > 0 ? uniqueCondHours[uniqueCondHours.length - 1] : null;
      const nowRef = Number.isFinite(opts.nowMs) ? opts.nowMs : Date.now();
      const referenceMs = Number.isFinite(maxMs) ? Math.min(nowRef, maxMs) : nowRef;
      const outOfRotationHours = (lastSeenMs !== null && Number.isFinite(referenceMs))
        ? Math.max(0, Math.round((referenceMs - lastSeenMs) / MS_PER_HOUR))
        : null;

      return {
        condition,
        count,
        sharePct: (count / totalEvents) * 100,
        mapCount: mapsSet.size,
        maps: Array.from(mapsSet).sort(),
        mapDist,
        isExclusive: mapsSet.size === 1,
        exclusiveMap: mapsSet.size === 1 ? Array.from(mapsSet)[0] : null,
        topMap,
        lowMap,
        firstDate,
        lastDate,
        lastSeenMs,
        outOfRotationHours,
        activeDays,
        ratePerActiveDay,
        backToBackPct,
        avgCooldownHours,
        minGapHours,
        maxGapHours,
        dominantGapHours,
        topGaps,
        rhythmProfile
      };
    }).sort((a, b) => b.count - a.count || a.condition.localeCompare(b.condition));

    // Build map stats
    const maps = Array.from(mapCounts.entries()).map(([map, count]) => {
      const mc = mapCondCounts.get(map) || new Map();
      const topConditions = Array.from(mc.entries())
        .map(([condition, cCount]) => ({ condition, count: cCount }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 3);

      return {
        map,
        count,
        sharePct: (count / totalEvents) * 100,
        distinctConditions: mc.size,
        topConditions
      };
    }).sort((a, b) => b.count - a.count || a.map.localeCompare(b.map));

    // Heatmap
    const heatmapConditions = conditions.map(c => c.condition);
    const heatmapMaps = maps.map(m => m.map);
    const cells = {};
    let maxCell = 0;
    cellCounts.forEach((val, key) => {
      cells[key] = val;
      if (val > maxCell) maxCell = val;
    });

    // Concurrency distribution
    const concMap = new Map();
    let peakConcurrency = { count: 0, slotMs: null, events: [] };
    hourSlotEvents.forEach((slotEvts, slotMs) => {
      const c = slotEvts.length;
      concMap.set(c, (concMap.get(c) || 0) + 1);
      if (c > peakConcurrency.count) {
        peakConcurrency = { count: c, slotMs, events: slotEvts };
      }
    });

    const concurrencyDistribution = Array.from(concMap.entries())
      .map(([concurrentCount, hours]) => ({
        concurrentCount,
        hours,
        sharePct: uniqueHours > 0 ? (hours / uniqueHours) * 100 : 0
      }))
      .sort((a, b) => a.concurrentCount - b.concurrentCount);

    // Hourly & Daily trends
    const hourlyDistribution = hourOfDayCounts.map((count, hour) => ({ hour, count }));
    const dailyTrend = Array.from(dayCounts.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, count]) => ({
        date,
        count,
        distinctConditions: dayConds.has(date) ? dayConds.get(date).size : 0
      }));

    // Tag retired / newly added conditions when multi-day span exists
    const globalFirstDate = dailyTrend.length > 0 ? dailyTrend[0].date : null;
    const nowRefMs = Number.isFinite(opts.nowMs) ? opts.nowMs : Date.now();
    const refMs = Number.isFinite(maxMs) ? Math.min(nowRefMs, maxMs) : nowRefMs;
    const refDateObj = new Date(refMs);
    const refDateStr = `${refDateObj.getUTCFullYear()}-${String(refDateObj.getUTCMonth() + 1).padStart(2, "0")}-${String(refDateObj.getUTCDate()).padStart(2, "0")}`;
    conditions.forEach(c => {
      c.isRetired = Boolean(dailyTrend.length >= 5 && c.lastDate &&
        (Date.parse(refDateStr) - Date.parse(c.lastDate)) >= 3 * 24 * MS_PER_HOUR);
      c.isNew = Boolean(dailyTrend.length >= 5 && c.firstDate && globalFirstDate &&
        (Date.parse(c.firstDate) - Date.parse(globalFirstDate)) >= 3 * 24 * MS_PER_HOUR);
      const outH = c.outOfRotationHours || 0;
      const expectedMax = c.avgCooldownHours !== null ? Math.max(12, c.avgCooldownHours * 2.5) : 24;
      c.isOutOfRotation = Boolean(outH >= 24 || (outH >= 10 && outH > expectedMax));
    });

    const outOfRotationList = conditions
      .filter(c => c.isOutOfRotation)
      .slice()
      .sort((a, b) => (b.outOfRotationHours || 0) - (a.outOfRotationHours || 0));

    const weekdayOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const weekdayDistribution = weekdayOrder.map(day => ({
      day,
      short: day.slice(0, 3),
      count: weekdayCounts.get(day) || 0
    }));

    // Map-exclusive conditions
    const exclusivities = conditions
      .filter(c => c.isExclusive)
      .map(c => ({ condition: c.condition, map: c.exclusiveMap, count: c.count }));

    // Automated Insights
    const insights = [];

    if (conditions.length >= 2) {
      const top1 = conditions[0];
      const top2 = conditions[1];
      const combinedPct = top1.sharePct + top2.sharePct;
      insights.push({
        type: "dominance",
        accent: "amber",
        icon: "👑",
        title: "Top Rotation Dominance",
        body: `${top1.condition} (${top1.count}) and ${top2.condition} (${top2.count}) together account for ${combinedPct.toFixed(1)}% of all ${totalEvents} recorded events.`
      });
    }

    // Multi-map spawn biases (only for conditions that spawn on 2+ maps)
    const multiMapBiases = conditions
      .filter(c => c.mapCount >= 2 && c.topMap && c.lowMap && c.count >= 15)
      .map(c => ({
        condition: c.condition,
        count: c.count,
        mapCount: c.mapCount,
        topMap: c.topMap,
        lowMap: c.lowMap,
        mapDist: c.mapDist,
        skewRatio: c.lowMap.count > 0 ? c.topMap.count / c.lowMap.count : c.topMap.count
      }))
      .sort((a, b) => b.topMap.pct - a.topMap.pct);

    if (multiMapBiases.length > 0) {
      const topTwo = multiMapBiases.slice(0, 2).map(b =>
        `${b.condition} spawns ${b.topMap.pct.toFixed(0)}% on ${b.topMap.map} (vs. ${b.lowMap.pct.toFixed(0)}% on ${b.lowMap.map})`
      ).join("; ");
      insights.push({
        type: "map-bias",
        accent: "sky",
        icon: "🎯",
        title: "Hidden Multi-Map Spawn Bias",
        body: `Even multi-map events heavily favor specific sectors: ${topTwo}.`
      });
    }

    // Rotation pool shifts (conditions that rotated out early or joined mid-period)
    if (dailyTrend.length >= 5) {
      const globalFirst = dailyTrend[0].date;
      const globalLast = dailyTrend[dailyTrend.length - 1].date;
      const rotatedOut = conditions.filter(c => c.lastDate && c.lastDate < globalLast &&
        (Date.parse(globalLast) - Date.parse(c.lastDate)) >= 3 * 24 * MS_PER_HOUR);
      const rotatedIn = conditions.filter(c => c.firstDate && c.firstDate > globalFirst &&
        (Date.parse(c.firstDate) - Date.parse(globalFirst)) >= 3 * 24 * MS_PER_HOUR);

      if (rotatedOut.length > 0 || rotatedIn.length > 0) {
        const parts = [];
        if (rotatedOut.length > 0) {
          parts.push(`Rotated out: ${rotatedOut.map(c => `${c.condition} (out ${formatDurationHours(c.outOfRotationHours)})`).join(", ")}`);
        }
        if (rotatedIn.length > 0) {
          parts.push(`Added later: ${rotatedIn.map(c => `${c.condition} (since ${c.firstDate})`).join(", ")}`);
        }
        insights.push({
          type: "rotation-shift",
          accent: "emerald",
          icon: "🔄",
          title: "Rotation Pool Changes Detected",
          body: parts.join(" · ") + "."
        });
      }
    }

    // Top simultaneous condition pairing
    const pairCounts = new Map();
    hourSlotEvents.forEach(slotEvts => {
      const uniq = Array.from(new Set(slotEvts.map(e => e.condition))).sort();
      for (let i = 0; i < uniq.length; i++) {
        for (let j = i + 1; j < uniq.length; j++) {
          const pk = `${uniq[i]}|||${uniq[j]}`;
          pairCounts.set(pk, (pairCounts.get(pk) || 0) + 1);
        }
      }
    });
    const sortedPairs = Array.from(pairCounts.entries()).sort((a, b) => b[1] - a[1]);
    const topPairings = sortedPairs.slice(0, 8).map(([key, hours]) => {
      const [condA, condB] = key.split("|||");
      return {
        condA,
        condB,
        hours,
        sharePct: uniqueHours > 0 ? (hours / uniqueHours) * 100 : 0
      };
    });
    const topPairEntry = sortedPairs[0];
    if (topPairEntry && uniqueHours > 0) {
      const [cA, cB] = topPairEntry[0].split("|||");
      const pairHours = topPairEntry[1];
      const pairPct = (pairHours / uniqueHours) * 100;
      insights.push({
        type: "cooccurrence",
        accent: "purple",
        icon: "🔗",
        title: "Most Frequent Overlap Pair",
        body: `${cA} + ${cB} run simultaneously in ${pairHours} hours (${pairPct.toFixed(1)}% of all active hours).`
      });
    }

    const withCooldown = conditions.filter(c => c.avgCooldownHours !== null);
    if (withCooldown.length >= 2) {
      const fastest = withCooldown.slice().sort((a, b) => a.avgCooldownHours - b.avgCooldownHours)[0];
      const slowest = withCooldown.slice().sort((a, b) => b.avgCooldownHours - a.avgCooldownHours)[0];
      insights.push({
        type: "cadence",
        accent: "emerald",
        icon: "⏱️",
        title: "Fastest vs. Rarest Cadence",
        body: `${fastest.condition} returns fastest (avg ${formatDurationHours(fastest.avgCooldownHours, 1)} gap), while ${slowest.condition} has the longest wait (avg ${formatDurationHours(slowest.avgCooldownHours, 1)}, max ${formatDurationHours(slowest.maxGapHours)}).`
      });
    }

    if (concurrencyDistribution.length > 0) {
      const modeConc = concurrencyDistribution.slice().sort((a, b) => b.hours - a.hours)[0];
      insights.push({
        type: "concurrency",
        accent: "purple",
        icon: "⚡",
        title: "Typical Simultaneous Load",
        body: `Most hours run ${modeConc.concurrentCount} concurrent events (${modeConc.sharePct.toFixed(1)}% of active hours). Peak recorded concurrency reached ${peakConcurrency.count} simultaneous events.`
      });
    }

    const predictableCandidates = conditions.filter(c => c.count >= 20 && c.topGaps && c.topGaps[0]);
    if (predictableCandidates.length >= 2) {
      const mostClockwork = predictableCandidates.slice().sort((a, b) => b.topGaps[0].sharePct - a.topGaps[0].sharePct)[0];
      const mostErratic = predictableCandidates.slice().sort((a, b) => (b.maxGapHours || 0) - (a.maxGapHours || 0))[0];
      insights.push({
        type: "predictability",
        accent: "rose",
        icon: "🎯",
        title: "Most Clockwork vs. Most Erratic",
        body: `${mostClockwork.condition} is the most predictable (${mostClockwork.topGaps[0].sharePct.toFixed(0)}% of spawns hit an exact ${mostClockwork.topGaps[0].gapHours}h interval), while ${mostErratic.condition} is the most erratic (gaps range from ${formatDurationHours(mostErratic.minGapHours)} to ${formatDurationHours(mostErratic.maxGapHours)}).`
      });
    }

    const chainers = conditions
      .filter(c => c.count >= 15 && c.backToBackPct > 0)
      .sort((a, b) => b.backToBackPct - a.backToBackPct);
    if (chainers.length > 0) {
      const topChainers = chainers.slice(0, 2).map(c => `${c.condition} (${c.backToBackPct.toFixed(0)}%)`).join(" & ");
      insights.push({
        type: "streaks",
        accent: "amber",
        icon: "🔁",
        title: "Back-to-Back Streak Tendency",
        body: `${topChainers} frequently spawn in consecutive 1h slots, while most other conditions enforce at least a 2–3h cooldown.`
      });
    }

    // Group conditions by rhythm tier
    const rhythmOrder = [
      { id: "ultra-fast", label: "Ultra-Fast (1–2h)", accent: "amber", description: "Runs back-to-back or every other hour." },
      { id: "core-cycle", label: "Core Cycle (2–3h)", accent: "emerald", description: "Steady 2h or 3h rotation rhythm." },
      { id: "medium-cycle", label: "Medium Cycle (3–5h)", accent: "sky", description: "Regular 3–5h intervals between spawns." },
      { id: "wave-cluster", label: "Wave / Cluster", accent: "purple", description: "Active 2–4h bursts separated by long pauses." },
      { id: "daily-rare", label: "Daily / Rare (16h+)", accent: "rose", description: "Low-frequency conditions (~1× per day or rarer)." },
      { id: "single", label: "Single Occurrence", accent: "slate", description: "Only 1 slot in the active timeframe." }
    ];

    const rhythmGroups = rhythmOrder.map(group => {
      const members = conditions.filter(c => c.rhythmProfile && c.rhythmProfile.id === group.id);
      return Object.assign({}, group, { conditions: members });
    }).filter(g => g.conditions.length > 0);

    // Compute momentum / trends (recent window vs earlier window)
    let trends = null;
    if (dailyTrend.length >= 4) {
      const recentDaysCount = Math.min(5, Math.max(2, Math.floor(dailyTrend.length / 3)));
      const splitIdx = dailyTrend.length - recentDaysCount;
      const earlierDates = new Set(dailyTrend.slice(0, splitIdx).map(d => d.date));
      const recentDates = new Set(dailyTrend.slice(splitIdx).map(d => d.date));
      const earlierDaysCount = earlierDates.size;

      const eCounts = new Map();
      const rCounts = new Map();
      items.forEach(e => {
        const ms = parseUtcTimestamp(e.startTime);
        if (ms === null) return;
        const d = new Date(ms);
        const dayKey = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
        const cond = e.condition || "Unknown";
        if (earlierDates.has(dayKey)) eCounts.set(cond, (eCounts.get(cond) || 0) + 1);
        else if (recentDates.has(dayKey)) rCounts.set(cond, (rCounts.get(cond) || 0) + 1);
      });

      const trendItems = conditions.map(c => {
        const ec = eCounts.get(c.condition) || 0;
        const rc = rCounts.get(c.condition) || 0;
        const earlierRate = earlierDaysCount > 0 ? ec / earlierDaysCount : 0;
        const recentRate = recentDaysCount > 0 ? rc / recentDaysCount : 0;
        const deltaPct = earlierRate > 0 ? ((recentRate - earlierRate) / earlierRate) * 100 : (recentRate > 0 ? 100 : 0);

        let direction = "steady";
        if (earlierRate === 0 && recentRate > 0) direction = "new";
        else if (recentRate === 0 && earlierRate > 0) direction = "paused";
        else if (deltaPct >= 20) direction = "rising";
        else if (deltaPct <= -20) direction = "dropping";

        return {
          condition: c.condition,
          earlierCount: ec,
          recentCount: rc,
          earlierRate,
          recentRate,
          deltaPct,
          direction
        };
      }).sort((a, b) => Math.abs(b.deltaPct) - Math.abs(a.deltaPct));

      trends = {
        earlierDays: earlierDaysCount,
        recentDays: recentDaysCount,
        earlierRange: `${dailyTrend[0].date} – ${dailyTrend[splitIdx - 1].date}`,
        recentRange: `${dailyTrend[splitIdx].date} – ${dailyTrend[dailyTrend.length - 1].date}`,
        items: trendItems
      };
    }

    return {
      totalEvents,
      uniqueHours,
      uniqueDays,
      avgPerHour,
      avgPerDay,
      dateRange: Number.isFinite(minMs) && Number.isFinite(maxMs) ? { startMs: minMs, endMs: maxMs } : null,
      conditions,
      rhythmGroups,
      outOfRotationList,
      topPairings,
      multiMapBiases,
      maps,
      heatmap: {
        conditions: heatmapConditions,
        maps: heatmapMaps,
        cells,
        maxCell
      },
      hourlyDistribution,
      dailyTrend,
      trends,
      weekdayDistribution,
      concurrencyDistribution,
      peakConcurrency,
      exclusivities,
      insights
    };
  }

  function filterEventsByRegion(events, regionKey) {
    const items = Array.isArray(events) ? events : [];
    if (!regionKey || regionKey === "ALL") return items;

    const filtered = [];
    items.forEach(e => {
      const rts = e && e.regionTimestamps;
      const pair = rts && rts[regionKey];
      if (!Array.isArray(pair) || pair.length !== 2) return;
      const startMs = parseUtcTimestamp(pair[0]);
      const endMs = parseUtcTimestamp(pair[1]);
      if (startMs === null || endMs === null || endMs <= startMs) return;
      filtered.push(Object.assign({}, e, {
        startTime: startMs,
        endTime: endMs
      }));
    });
    return filtered;
  }

  return {
    parseUtcTimestamp,
    parseAnalyticsCsv,
    mergeEventSources,
    filterEventsByRegion,
    formatDurationHours,
    buildAnalyticsReport
  };
});
