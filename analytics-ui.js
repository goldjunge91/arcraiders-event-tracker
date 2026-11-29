(function (root) {
  "use strict";

  let lastEvents = [];
  let selectedRegion = "ALL";
  let rhythmMap = "ALL";
  let pieMode = "all"; // "all" | "single"
  let pieCondition = "";
  let sortKey = "count";
  let sortDir = "desc";
  let heatmapMode = "count"; // "count" | "row" | "col"

  const PIE_PALETTE = [
    "#f59e0b", "#38bdf8", "#10b981", "#a855f7", "#f43f5e",
    "#eab308", "#06b6d4", "#22c55e", "#ec4899", "#6366f1",
    "#fb923c", "#14b8a6", "#84cc16", "#8b5cf6", "#ef4444",
    "#64748b", "#0ea5e9", "#d946ef"
  ];

  const REGION_LABELS = {
    ALL: "All Regions",
    europe: "Europe (CET)",
    "north-america": "North America (ET)",
    "south-america": "South America (BRT)",
    oceania: "Oceania (AEDT)",
    asia: "Asia (JST)"
  };

  const ACCENT_CARD_CLASSES = {
    amber: "border-amber-500/30 bg-amber-500/5 text-amber-300",
    sky: "border-sky-500/30 bg-sky-500/5 text-sky-300",
    emerald: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300",
    purple: "border-purple-500/30 bg-purple-500/5 text-purple-300",
    rose: "border-rose-500/30 bg-rose-500/5 text-rose-300",
    slate: "border-slate-700/60 bg-slate-900/50 text-slate-300"
  };

  const RHYTHM_BADGE_CLASSES = {
    amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    sky: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    purple: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    rose: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    slate: "bg-slate-800 text-slate-300 border-slate-700"
  };

  function sortConditions(key) {
    if (sortKey === key) {
      sortDir = sortDir === "desc" ? "asc" : "desc";
    } else {
      sortKey = key;
      sortDir = key === "condition" ? "asc" : "desc";
    }
    ["condition", "count", "rate", "avgGap", "maxGap", "outOfRotation"].forEach(k => {
      const el = document.getElementById(`sort-ind-${k}`);
      if (el) el.innerText = k === sortKey ? (sortDir === "desc" ? "▼" : "▲") : "";
    });
    render(lastEvents);
  }

  function setHeatmapMode(mode) {
    heatmapMode = mode === "row" || mode === "col" ? mode : "count";
    const activeCls = ["bg-amber-500/20", "text-amber-300", "border-amber-500/40", "font-bold"];
    const inactiveCls = ["text-[var(--muted)]", "hover:text-white", "border-transparent", "font-semibold"];
    ["count", "row", "col"].forEach(m => {
      const btn = document.getElementById(`btn-hm-${m}`);
      if (!btn) return;
      if (m === heatmapMode) {
        btn.classList.add(...activeCls);
        btn.classList.remove(...inactiveCls);
      } else {
        btn.classList.remove(...activeCls);
        btn.classList.add(...inactiveCls);
      }
    });
    const sub = document.getElementById("analyticsHeatmapSubtitle");
    if (sub) {
      if (heatmapMode === "row") sub.innerText = "Row-normalized share: where each condition spawns most often.";
      else if (heatmapMode === "col") sub.innerText = "Column-normalized share: what each sector's event mix looks like.";
      else sub.innerText = "Exact event count for every Condition and Map combination.";
    }
    render(lastEvents);
  }

  function setRegion(regionKey) {
    selectedRegion = regionKey || "ALL";
    const activeCls = ["bg-amber-500/20", "text-amber-300", "border-amber-500/40", "font-bold"];
    const inactiveCls = ["text-[var(--muted)]", "hover:text-white", "border-transparent", "font-semibold"];
    ["ALL", "europe", "north-america", "south-america", "oceania", "asia"].forEach(r => {
      const btn = document.getElementById(`btn-reg-${r}`);
      if (!btn) return;
      if (r === selectedRegion) {
        btn.classList.add(...activeCls);
        btn.classList.remove(...inactiveCls);
      } else {
        btn.classList.remove(...activeCls);
        btn.classList.add(...inactiveCls);
      }
    });
    render(lastEvents);
  }

  function setPieMode(mode) {
    pieMode = mode === "single" ? "single" : "all";
    const activeCls = ["bg-amber-500/20", "text-amber-300", "border-amber-500/40", "font-bold"];
    const inactiveCls = ["text-[var(--muted)]", "hover:text-white", "border-transparent", "font-semibold"];
    ["all", "single"].forEach(m => {
      const btn = document.getElementById(`btn-pie-${m}`);
      if (!btn) return;
      if (m === pieMode) {
        btn.classList.add(...activeCls);
        btn.classList.remove(...inactiveCls);
      } else {
        btn.classList.remove(...activeCls);
        btn.classList.add(...inactiveCls);
      }
    });
    const sel = document.getElementById("analyticsPieConditionSelect");
    if (sel) {
      if (pieMode === "single") sel.classList.remove("hidden");
      else sel.classList.add("hidden");
    }
    render(lastEvents);
  }

  function setPieCondition(cond) {
    pieCondition = cond || "";
    if (pieMode !== "single") {
      setPieMode("single");
    } else {
      render(lastEvents);
    }
  }

  function setRhythmMap(mapName) {
    rhythmMap = mapName || "ALL";
    render(lastEvents);
  }

  function render(filteredEvents) {
    if (typeof root.AnalyticsInsights === "undefined") return;
    lastEvents = Array.isArray(filteredEvents) ? filteredEvents : [];
    const icons = root.CONDITION_ICONS || {};
    const scopedEvents = root.AnalyticsInsights.filterEventsByRegion(lastEvents, selectedRegion);
    const report = root.AnalyticsInsights.buildAnalyticsReport(scopedEvents, { useUtc: true });

    const badge = document.getElementById("analyticsDatasetBadge");
    if (badge) {
      const regLabel = REGION_LABELS[selectedRegion] || selectedRegion;
      badge.innerText = report.totalEvents === 0
        ? `0 events (${regLabel})`
        : `${report.totalEvents.toLocaleString()} events · ${report.uniqueDays} day${report.uniqueDays === 1 ? "" : "s"} · ${regLabel}`;
    }

    renderKpis(report, icons);
    renderPieChart(report, icons);
    renderInsights(report);
    renderRhythmProfiles(scopedEvents, report, icons);
    renderOutOfRotation(report, icons);
    renderTrends(report, icons);
    renderTopPairings(report, icons);
    renderDailyChart(report);
    renderConditionTable(report, icons);
    renderMultiMapBias(report, icons);
    renderMapBreakdown(report);
    renderConcurrencyBreakdown(report);
    renderHeatmap(report, icons);
  }

  function renderKpis(report, icons) {
    const kpiGrid = document.getElementById("analyticsKpiGrid");
    if (!kpiGrid) return;

    if (report.totalEvents === 0) {
      kpiGrid.innerHTML = `<div class="col-span-full bg-slate-950/70 border border-slate-800 rounded-xl p-6 text-center text-xs text-slate-400">No events match the current timeframe or search filter.</div>`;
      return;
    }

    const topCond = report.conditions[0];
    const activePool = report.conditions.filter(c => !c.isRetired);
    const retiredCount = report.conditions.length - activePool.length;
    const rarestActive = activePool.slice().sort((a, b) => a.ratePerActiveDay - b.ratePerActiveDay)[0] || report.conditions[report.conditions.length - 1];
    const topMap = report.maps[0];
    const topIcon = topCond && icons[topCond.condition]
      ? `<img src="${icons[topCond.condition]}" class="w-5 h-5 rounded object-contain bg-slate-900 border border-slate-700/60" alt="">`
      : "";

    kpiGrid.innerHTML = `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Total Recorded Events</div>
        <div class="text-2xl font-black text-white mt-1 font-mono">${report.totalEvents.toLocaleString()}</div>
        <div class="text-[11px] text-slate-400 mt-1">${report.avgPerHour.toFixed(2)} / active hour · ${activePool.length} active${retiredCount > 0 ? `, ${retiredCount} retired` : ""}</div>
      </div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Most Frequent Condition</div>
        <div class="flex items-center gap-2 mt-1">
          ${topIcon}
          <span class="text-base font-black text-amber-300 truncate">${topCond ? topCond.condition : "—"}</span>
        </div>
        <div class="text-[11px] text-slate-400 mt-1">${topCond ? `${topCond.count} events (${topCond.ratePerActiveDay.toFixed(1)}/day)` : "—"}</div>
      </div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Busiest Sector (Map)</div>
        <div class="text-base font-black text-sky-300 mt-1 truncate">${topMap ? topMap.map : "—"}</div>
        <div class="text-[11px] text-slate-400 mt-1">${topMap ? `${topMap.count} events (${topMap.sharePct.toFixed(1)}%) · ${topMap.distinctConditions} conds` : "—"}</div>
      </div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Peak Concurrency</div>
        <div class="text-2xl font-black text-purple-300 mt-1 font-mono">${report.peakConcurrency.count}x</div>
        <div class="text-[11px] text-slate-400 mt-1">Simultaneous events in a single hour</div>
      </div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Rarest Active Condition</div>
        <div class="text-base font-black text-emerald-300 mt-1 truncate">${rarestActive ? rarestActive.condition : "—"}</div>
        <div class="text-[11px] text-slate-400 mt-1">${rarestActive ? `${rarestActive.ratePerActiveDay.toFixed(1)}/day · avg ${rarestActive.avgCooldownHours ? rarestActive.avgCooldownHours.toFixed(1) + "h" : "—"} gap` : "—"}</div>
      </div>
    `;
  }

  function renderPieChart(report, icons) {
    const svgContainer = document.getElementById("analyticsPieSvgContainer");
    const legendContainer = document.getElementById("analyticsPieLegend");
    const selectEl = document.getElementById("analyticsPieConditionSelect");
    const subtitleEl = document.getElementById("analyticsPieSubtitle");
    if (!svgContainer || !legendContainer) return;

    const condNames = report.conditions.map(c => c.condition);
    if (selectEl) {
      if (!pieCondition || !condNames.includes(pieCondition)) {
        pieCondition = condNames[0] || "";
      }
      selectEl.innerHTML = condNames.map(c =>
        `<option value="${c}" ${c === pieCondition ? "selected" : ""}>${c}</option>`
      ).join("");
    }

    let slices = [];
    let centerTotal = 0;
    let centerLabel = "Total Events";

    if (pieMode === "single" && pieCondition) {
      const condObj = report.conditions.find(c => c.condition === pieCondition);
      const dist = condObj && condObj.mapDist ? condObj.mapDist : [];
      centerTotal = condObj ? condObj.count : 0;
      centerLabel = pieCondition;
      if (subtitleEl) subtitleEl.innerText = `Sector breakdown for ${pieCondition} (${centerTotal} events).`;
      slices = dist.map((d, i) => ({
        label: d.map,
        count: d.count,
        pct: d.pct,
        color: PIE_PALETTE[i % PIE_PALETTE.length],
        icon: ""
      }));
    } else {
      centerTotal = report.totalEvents;
      centerLabel = REGION_LABELS[selectedRegion] || "All Events";
      if (subtitleEl) subtitleEl.innerText = "Share of all recorded conditions — click any slice or item to inspect its sector split.";
      slices = report.conditions.map((c, i) => ({
        label: c.condition,
        count: c.count,
        pct: c.sharePct,
        color: PIE_PALETTE[i % PIE_PALETTE.length],
        icon: icons[c.condition] || ""
      }));
    }

    if (centerTotal === 0 || slices.length === 0) {
      svgContainer.innerHTML = `<div class="text-xs text-slate-500 py-10">No data for pie chart.</div>`;
      legendContainer.innerHTML = "";
      return;
    }

    // Build SVG Donut using stroke-dasharray on circles (clean, handles 100% single-slice too!)
    const size = 220;
    const cx = 110;
    const cy = 110;
    const r = 78;
    const circumference = 2 * Math.PI * r;
    let cumulativePct = 0;

    const circlesHtml = slices.map(s => {
      const dashLen = (s.pct / 100) * circumference;
      const dashGap = Math.max(0, circumference - dashLen);
      const offset = -(cumulativePct / 100) * circumference;
      cumulativePct += s.pct;
      const clickHandler = pieMode === "all"
        ? `onclick="AnalyticsUI.setPieCondition('${s.label.replace(/'/g, "\\'")}')"`
        : "";
      return `
        <circle
          cx="${cx}" cy="${cy}" r="${r}"
          fill="transparent"
          stroke="${s.color}"
          stroke-width="32"
          stroke-dasharray="${dashLen.toFixed(2)} ${dashGap.toFixed(2)}"
          stroke-dashoffset="${offset.toFixed(2)}"
          transform="rotate(-90 ${cx} ${cy})"
          class="${pieMode === "all" ? "cursor-pointer hover:opacity-85 transition-opacity" : ""}"
          ${clickHandler}
        >
          <title>${s.label}: ${s.count} (${s.pct.toFixed(1)}%)</title>
        </circle>
      `;
    }).join("");

    svgContainer.innerHTML = `
      <div class="relative w-[220px] h-[220px] flex items-center justify-center">
        <svg viewBox="0 0 ${size} ${size}" class="w-full h-full drop-shadow-xl">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" stroke="#1e2230" stroke-width="32"></circle>
          ${circlesHtml}
        </svg>
        <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 text-center">
          <div class="text-2xl font-black text-white font-mono leading-none">${centerTotal.toLocaleString()}</div>
          <div class="text-[10px] text-[var(--muted)] font-semibold mt-1 truncate max-w-[110px]">${centerLabel}</div>
        </div>
      </div>
    `;

    legendContainer.innerHTML = slices.map(s => {
      const clickAttr = pieMode === "all"
        ? `onclick="AnalyticsUI.setPieCondition('${s.label.replace(/'/g, "\\'")}')"`
        : "";
      const hoverCls = pieMode === "all" ? "cursor-pointer hover:bg-slate-900" : "";
      return `
        <div ${clickAttr} class="flex items-center justify-between gap-2 bg-slate-950/60 border border-slate-800/80 rounded-lg px-2.5 py-1.5 ${hoverCls} transition">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-2.5 h-2.5 rounded-full flex-shrink-0" style="background-color: ${s.color}"></span>
            ${s.icon ? `<img src="${s.icon}" class="w-4 h-4 rounded object-contain flex-shrink-0" alt="" onerror="this.style.display='none'">` : ""}
            <span class="text-xs font-semibold text-white truncate">${s.label}</span>
          </div>
          <div class="text-right font-mono text-[11px] flex-shrink-0">
            <span class="text-white font-bold">${s.count}</span>
            <span class="text-slate-400 ml-1">(${s.pct.toFixed(1)}%)</span>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderInsights(report) {
    const insightsGrid = document.getElementById("analyticsInsightsGrid");
    const insightsCount = document.getElementById("analyticsInsightsCount");
    if (insightsCount) insightsCount.innerText = `${report.insights.length} Insights`;
    if (!insightsGrid) return;

    if (report.insights.length === 0) {
      insightsGrid.innerHTML = `<div class="col-span-full text-xs text-slate-500">Not enough data to extract insights.</div>`;
      return;
    }

    insightsGrid.innerHTML = report.insights.map(ins => {
      const cls = ACCENT_CARD_CLASSES[ins.accent] || ACCENT_CARD_CLASSES.amber;
      return `
        <div class="rounded-xl border ${cls} p-3.5 flex flex-col gap-1.5">
          <div class="text-xs font-bold flex items-center gap-1.5">
            <span>${ins.icon}</span>
            <span>${ins.title}</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">${ins.body}</p>
        </div>
      `;
    }).join("");
  }

  function renderRhythmProfiles(scopedEvents, globalReport, icons) {
    const container = document.getElementById("analyticsRhythmGrid");
    const selectEl = document.getElementById("analyticsRhythmMapSelect");
    const subtitleEl = document.getElementById("analyticsRhythmSubtitle");
    if (!container) return;

    const availableMaps = (globalReport.maps || []).map(m => m.map);
    if (selectEl) {
      if (rhythmMap !== "ALL" && !availableMaps.includes(rhythmMap)) {
        rhythmMap = "ALL";
      }
      selectEl.innerHTML = [
        `<option value="ALL" ${rhythmMap === "ALL" ? "selected" : ""}>🗺️ All Maps (Global)</option>`,
        ...availableMaps.map(m => `<option value="${m}" ${rhythmMap === m ? "selected" : ""}>📍 ${m}</option>`)
      ].join("");
    }

    const activeReport = rhythmMap === "ALL"
      ? globalReport
      : root.AnalyticsInsights.buildAnalyticsReport(
          scopedEvents.filter(e => e.map === rhythmMap),
          { useUtc: true }
        );

    if (subtitleEl) {
      subtitleEl.innerText = rhythmMap === "ALL"
        ? "Global repeat intervals across all maps — select a specific map to see exact per-map cooldowns."
        : `Exact repeat intervals on ${rhythmMap} only (${activeReport.totalEvents} events).`;
    }

    if (!activeReport.rhythmGroups || activeReport.rhythmGroups.length === 0) {
      container.innerHTML = `<div class="col-span-full text-xs text-slate-500">No rhythm data available.</div>`;
      return;
    }

    container.innerHTML = activeReport.rhythmGroups.map(group => {
      const cardCls = ACCENT_CARD_CLASSES[group.accent] || ACCENT_CARD_CLASSES.slate;
      const badgeCls = RHYTHM_BADGE_CLASSES[group.accent] || RHYTHM_BADGE_CLASSES.slate;
      const itemsHtml = group.conditions.map(c => {
        const icon = icons[c.condition]
          ? `<img src="${icons[c.condition]}" class="w-4 h-4 rounded object-contain flex-shrink-0" alt="" onerror="this.style.display='none'">`
          : "";
        const fmt = root.AnalyticsInsights.formatDurationHours;
        const topGapText = c.topGaps && c.topGaps.length > 0
          ? c.topGaps.slice(0, 2).map(g => `${fmt(g.gapHours)} (${g.occurrences}×)`).join(", ")
          : "—";
        const avgText = c.avgCooldownHours !== null ? `Ø ${fmt(c.avgCooldownHours, 1)}` : "1×";
        const mapHint = rhythmMap === "ALL"
          ? (c.mapCount === 1 ? c.exclusiveMap : `${c.mapCount} maps · top: ${c.topMap ? c.topMap.map : ""}`)
          : `${c.count}× on ${rhythmMap}`;

        return `
          <div onclick="navigateToDeepDive('${c.condition}')" class="flex items-center justify-between gap-2 bg-slate-950/60 hover:bg-slate-900 border border-slate-800/80 rounded-lg px-2.5 py-1.5 cursor-pointer transition">
            <div class="flex items-center gap-2 min-w-0">
              ${icon}
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="text-xs font-semibold text-white truncate">${c.condition}</span>
                  ${c.isRetired ? `<span class="px-1 py-0.5 rounded text-[9px] font-mono bg-slate-800 text-slate-400">Out ${fmt(c.outOfRotationHours)}</span>` : ""}
                </div>
                <div class="text-[10px] text-slate-500 truncate">${mapHint}</div>
              </div>
            </div>
            <div class="text-right flex-shrink-0">
              <div class="text-[11px] font-mono font-bold text-slate-200">${avgText}</div>
              <div class="text-[10px] font-mono text-slate-400 hidden sm:block">${topGapText}</div>
            </div>
          </div>
        `;
      }).join("");

      return `
        <div class="rounded-xl border ${cardCls} p-4 flex flex-col gap-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="text-xs font-black tracking-wide">${group.label}</div>
              <div class="text-[11px] text-slate-400 mt-0.5">${group.description}</div>
            </div>
            <span class="px-2 py-0.5 rounded-md border text-[10px] font-mono font-bold ${badgeCls}">${group.conditions.length}</span>
          </div>
          <div class="space-y-1.5">
            ${itemsHtml}
          </div>
        </div>
      `;
    }).join("");
  }

  function renderOutOfRotation(report, icons) {
    const grid = document.getElementById("analyticsOutOfRotationGrid");
    const badge = document.getElementById("analyticsOutOfRotationBadge");
    if (!grid) return;

    const fmt = root.AnalyticsInsights.formatDurationHours;
    const list = report.outOfRotationList || [];
    if (badge) {
      badge.innerText = list.length === 0 ? "All Active" : `${list.length} Out / Paused`;
    }

    if (list.length === 0) {
      grid.innerHTML = `<div class="col-span-full text-xs text-emerald-300 bg-emerald-500/5 border border-emerald-500/20 rounded-xl px-4 py-3">All recorded conditions are currently active within their normal rotation cadence.</div>`;
      return;
    }

    grid.innerHTML = list.map(c => {
      const icon = icons[c.condition]
        ? `<img src="${icons[c.condition]}" class="w-5 h-5 rounded object-contain bg-slate-900 border border-slate-700/60 flex-shrink-0" alt="" onerror="this.style.display='none'">`
        : "";
      const outText = fmt(c.outOfRotationHours);
      const normalAvg = c.avgCooldownHours !== null ? `Normally every ${fmt(c.avgCooldownHours, 1)}` : "Single occurrence";
      const borderCls = c.isRetired
        ? "border-rose-500/30 bg-rose-500/5"
        : "border-amber-500/30 bg-amber-500/5";
      const pillCls = c.isRetired
        ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
        : "bg-amber-500/15 text-amber-300 border-amber-500/30";

      return `
        <div onclick="navigateToDeepDive('${c.condition}')" class="rounded-xl border ${borderCls} p-3.5 cursor-pointer hover:brightness-110 transition flex flex-col gap-2">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              ${icon}
              <span class="text-xs font-bold text-white truncate">${c.condition}</span>
            </div>
            <span class="px-2 py-0.5 rounded-md border text-[11px] font-mono font-bold flex-shrink-0 ${pillCls}">Out ${outText}</span>
          </div>
          <div class="flex items-center justify-between text-[11px] text-slate-400">
            <span>Last: <span class="font-mono text-slate-300">${c.lastDate || "—"}</span></span>
            <span>${normalAvg}</span>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderTrends(report, icons) {
    const grid = document.getElementById("analyticsTrendsGrid");
    const badge = document.getElementById("analyticsTrendsBadge");
    const sub = document.getElementById("analyticsTrendsSubtitle");
    if (!grid) return;

    if (!report.trends || !report.trends.items || report.trends.items.length === 0) {
      if (badge) badge.innerText = "Need 4+ days";
      grid.innerHTML = `<div class="col-span-full text-xs text-slate-500">Select a wider timeframe (at least 4 days) to compare recent vs. earlier frequency trends.</div>`;
      return;
    }

    const t = report.trends;
    if (badge) badge.innerText = `Last ${t.recentDays}d vs. Prev ${t.earlierDays}d`;
    if (sub) sub.innerText = `Recent (${t.recentRange}) compared against earlier period (${t.earlierRange}).`;

    // Show top movers (rising, new, dropping, paused) first, up to 12 cards
    const movers = t.items.filter(i => i.direction !== "steady").slice(0, 12);
    const displayList = movers.length > 0 ? movers : t.items.slice(0, 8);

    const dirStyle = {
      rising: { card: "border-emerald-500/30 bg-emerald-500/5", pill: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30", prefix: "↗ +" },
      new: { card: "border-sky-500/30 bg-sky-500/5", pill: "bg-sky-500/15 text-sky-300 border-sky-500/30", prefix: "✨ New" },
      dropping: { card: "border-amber-500/30 bg-amber-500/5", pill: "bg-amber-500/15 text-amber-300 border-amber-500/30", prefix: "↘ " },
      paused: { card: "border-rose-500/30 bg-rose-500/5", pill: "bg-rose-500/15 text-rose-300 border-rose-500/30", prefix: "⏸️ Paused" },
      steady: { card: "border-slate-700/60 bg-slate-900/40", pill: "bg-slate-800 text-slate-300 border-slate-700", prefix: "➖ " }
    };

    grid.innerHTML = displayList.map(item => {
      const st = dirStyle[item.direction] || dirStyle.steady;
      const icon = icons[item.condition]
        ? `<img src="${icons[item.condition]}" class="w-5 h-5 rounded object-contain bg-slate-900 border border-slate-700/60 flex-shrink-0" alt="" onerror="this.style.display='none'">`
        : "";
      const pillText = item.direction === "new"
        ? "✨ New"
        : item.direction === "paused"
          ? "⏸️ -100%"
          : `${st.prefix}${Math.round(item.deltaPct)}%`;

      return `
        <div onclick="navigateToDeepDive('${item.condition}')" class="rounded-xl border ${st.card} p-3.5 cursor-pointer hover:brightness-110 transition flex flex-col gap-2">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              ${icon}
              <span class="text-xs font-bold text-white truncate">${item.condition}</span>
            </div>
            <span class="px-2 py-0.5 rounded-md border text-[11px] font-mono font-bold flex-shrink-0 ${st.pill}">${pillText}</span>
          </div>
          <div class="flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>Prev: <span class="text-slate-300">${item.earlierRate.toFixed(1)}/d</span></span>
            <span>→</span>
            <span>Recent: <span class="text-white font-bold">${item.recentRate.toFixed(1)}/d</span></span>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderTopPairings(report, icons) {
    const container = document.getElementById("analyticsPairingsList");
    if (!container) return;

    const pairings = report.topPairings || [];
    if (pairings.length === 0) {
      container.innerHTML = `<div class="text-xs text-slate-500 py-4 text-center">No simultaneous pairs recorded.</div>`;
      return;
    }

    const maxHours = Math.max(1, ...pairings.map(p => p.hours));
    container.innerHTML = pairings.map(p => {
      const iconA = icons[p.condA] ? `<img src="${icons[p.condA]}" class="w-4 h-4 rounded object-contain" alt="" onerror="this.style.display='none'">` : "";
      const iconB = icons[p.condB] ? `<img src="${icons[p.condB]}" class="w-4 h-4 rounded object-contain" alt="" onerror="this.style.display='none'">` : "";
      const barW = Math.max(4, Math.round((p.hours / maxHours) * 100));

      return `
        <div onclick="navigateToCompare('${p.condA}', '${p.condB}')" class="bg-slate-950/60 hover:bg-slate-900 border border-slate-800/80 rounded-xl px-3 py-2 cursor-pointer transition">
          <div class="flex items-center justify-between gap-2 text-xs mb-1.5">
            <div class="flex items-center gap-1.5 min-w-0">
              ${iconA}
              <span class="font-bold text-white truncate">${p.condA}</span>
              <span class="text-slate-500">+</span>
              ${iconB}
              <span class="font-bold text-white truncate">${p.condB}</span>
            </div>
            <span class="font-mono text-[11px] text-purple-300 font-bold flex-shrink-0">${p.hours}h <span class="text-slate-500 font-normal">(${p.sharePct.toFixed(1)}%)</span></span>
          </div>
          <div class="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div class="bg-purple-400 h-full rounded-full" style="width: ${barW}%"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderDailyChart(report) {
    const dailyChart = document.getElementById("analyticsDailyChart");
    const dailyAvgBadge = document.getElementById("analyticsDailyAvgBadge");
    const dailyRangeLabels = document.getElementById("analyticsDailyRangeLabels");
    if (dailyAvgBadge) {
      dailyAvgBadge.innerText = report.uniqueDays > 0 ? `Avg: ${report.avgPerDay.toFixed(1)} / day` : "No data";
    }
    if (!dailyChart) return;

    if (report.dailyTrend.length === 0) {
      dailyChart.innerHTML = `<div class="w-full text-center text-xs text-slate-500 self-center">No daily data available</div>`;
      if (dailyRangeLabels) dailyRangeLabels.innerHTML = "";
      return;
    }

    const maxD = Math.max(1, ...report.dailyTrend.map(d => d.count));
    dailyChart.innerHTML = report.dailyTrend.map(d => {
      const pct = Math.max(6, Math.round((d.count / maxD) * 100));
      const isBelowHalf = d.count < report.avgPerDay * 0.65;
      const barCls = isBelowHalf ? "bg-slate-600 hover:bg-slate-500" : "bg-emerald-500/75 hover:bg-emerald-400";
      return `
        <div class="flex-1 min-w-[14px] h-full flex flex-col justify-end items-center group" title="${d.date}: ${d.count} events · ${d.distinctConditions} conditions">
          <div class="w-full rounded-t ${barCls} transition-all" style="height: ${pct}%"></div>
        </div>
      `;
    }).join("");

    if (dailyRangeLabels) {
      const first = report.dailyTrend[0].date;
      const last = report.dailyTrend[report.dailyTrend.length - 1].date;
      dailyRangeLabels.innerHTML = `<span>${first}</span><span>${report.dailyTrend.length} day${report.dailyTrend.length === 1 ? "" : "s"}</span><span>${last}</span>`;
    }
  }

  function renderConditionTable(report, icons) {
    const condBody = document.getElementById("analyticsConditionTableBody");
    if (!condBody) return;

    const maxCondCount = Math.max(1, ...report.conditions.map(c => c.count));
    const sorted = report.conditions.slice().sort((a, b) => {
      let va, vb;
      if (sortKey === "condition") {
        return sortDir === "asc" ? a.condition.localeCompare(b.condition) : b.condition.localeCompare(a.condition);
      } else if (sortKey === "rate") {
        va = a.ratePerActiveDay;
        vb = b.ratePerActiveDay;
      } else if (sortKey === "avgGap") {
        va = a.avgCooldownHours === null ? -1 : a.avgCooldownHours;
        vb = b.avgCooldownHours === null ? -1 : b.avgCooldownHours;
      } else if (sortKey === "maxGap") {
        va = a.maxGapHours === null ? -1 : a.maxGapHours;
        vb = b.maxGapHours === null ? -1 : b.maxGapHours;
      } else if (sortKey === "outOfRotation") {
        va = a.outOfRotationHours === null ? -1 : a.outOfRotationHours;
        vb = b.outOfRotationHours === null ? -1 : b.outOfRotationHours;
      } else {
        va = a.count;
        vb = b.count;
      }
      return sortDir === "asc" ? va - vb : vb - va;
    });

    const fmt = root.AnalyticsInsights.formatDurationHours;
    condBody.innerHTML = sorted.map(c => {
      const icon = icons[c.condition] || "";
      const barW = Math.round((c.count / maxCondCount) * 100);
      const avgGap = c.avgCooldownHours !== null ? fmt(c.avgCooldownHours, 1) : "—";
      const minMax = c.minGapHours !== null ? `${fmt(c.minGapHours)} / ${fmt(c.maxGapHours)}` : "—";
      const topGapsHtml = c.topGaps && c.topGaps.length > 0
        ? c.topGaps.slice(0, 2).map(g => `<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">${fmt(g.gapHours)} (${g.occurrences}×)</span>`).join(" ")
        : "—";
      const rhythmBadgeCls = RHYTHM_BADGE_CLASSES[(c.rhythmProfile && c.rhythmProfile.accent) || "slate"] || RHYTHM_BADGE_CLASSES.slate;
      const rhythmLabel = c.rhythmProfile ? c.rhythmProfile.short : "—";
      const statusTag = c.isRetired
        ? `<span class="ml-1.5 px-1.5 py-0.5 rounded text-[9px] font-mono bg-rose-500/10 text-rose-300 border border-rose-500/30" title="Out of rotation since ${c.lastDate}">Out ${fmt(c.outOfRotationHours)}</span>`
        : c.isNew
          ? `<span class="ml-1.5 px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30" title="Added ${c.firstDate}">Since ${c.firstDate.slice(5)}</span>`
          : "";

      const outH = c.outOfRotationHours;
      const outCell = outH === null
        ? "—"
        : outH === 0
          ? `<span class="text-emerald-400 font-semibold">Now</span>`
          : c.isOutOfRotation
            ? `<span class="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30 font-bold">Out ${fmt(outH)}</span>`
            : `<span class="text-slate-400">${fmt(outH)} ago</span>`;

      return `
        <tr class="hover:bg-slate-800/40 transition cursor-pointer" onclick="navigateToDeepDive('${c.condition}')">
          <td class="py-2.5 px-2 whitespace-nowrap">
            <div class="flex items-center gap-2">
              ${icon ? `<img src="${icon}" class="w-5 h-5 rounded object-contain bg-slate-900 border border-slate-700/60" alt="" onerror="this.style.display='none'">` : ""}
              <span class="font-bold text-white hover:text-amber-300 transition">${c.condition}</span>
              ${statusTag}
            </div>
          </td>
          <td class="py-2.5 px-2 text-right font-mono font-bold text-white">${c.count}</td>
          <td class="py-2.5 px-2 text-right font-mono text-slate-300">${c.ratePerActiveDay.toFixed(1)}/d</td>
          <td class="py-2.5 px-2">
            <div class="flex items-center gap-2">
              <div class="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div class="bg-amber-400 h-full rounded-full" style="width: ${barW}%"></div>
              </div>
              <span class="font-mono text-[10px] text-slate-400 w-10 text-right">${c.sharePct.toFixed(1)}%</span>
            </div>
          </td>
          <td class="py-2.5 px-2 whitespace-nowrap">
            <span class="px-2 py-0.5 rounded-md border text-[10px] font-semibold ${rhythmBadgeCls}">${rhythmLabel}</span>
          </td>
          <td class="py-2.5 px-2 text-right font-mono text-emerald-300">${avgGap}</td>
          <td class="py-2.5 px-2 whitespace-nowrap">${topGapsHtml}</td>
          <td class="py-2.5 px-2 text-right font-mono text-slate-400">${minMax}</td>
          <td class="py-2.5 px-2 text-right font-mono whitespace-nowrap">${outCell}</td>
          <td class="py-2.5 px-2 text-right font-mono text-slate-300">${c.mapCount}</td>
        </tr>
      `;
    }).join("");
  }

  function renderMultiMapBias(report, icons) {
    const container = document.getElementById("analyticsMultiMapBias");
    if (!container) return;

    const biases = (report.multiMapBiases || []).slice(0, 6);
    if (biases.length === 0) {
      container.innerHTML = `<div class="text-xs text-slate-500">Not enough multi-map data.</div>`;
      return;
    }

    container.innerHTML = biases.map(b => {
      const icon = icons[b.condition] ? `<img src="${icons[b.condition]}" class="w-4 h-4 rounded object-contain" alt="" onerror="this.style.display='none'">` : "";
      return `
        <div onclick="navigateToDeepDive('${b.condition}')" class="cursor-pointer group">
          <div class="flex items-center justify-between text-xs mb-1">
            <div class="flex items-center gap-1.5 min-w-0">
              ${icon}
              <span class="font-bold text-white group-hover:text-amber-300 transition truncate">${b.condition}</span>
            </div>
            <span class="font-mono text-[11px] text-sky-300 font-bold flex-shrink-0">${b.topMap.map} ${b.topMap.pct.toFixed(0)}%</span>
          </div>
          <div class="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div class="bg-sky-400 h-full rounded-full" style="width: ${Math.round(b.topMap.pct)}%"></div>
          </div>
          <div class="flex justify-between text-[10px] text-slate-500 mt-0.5">
            <span>${b.mapCount} maps total</span>
            <span>Lowest: ${b.lowMap.map} (${b.lowMap.pct.toFixed(0)}%)</span>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderMapBreakdown(report) {
    const mapBreakdown = document.getElementById("analyticsMapBreakdown");
    if (!mapBreakdown) return;

    const maxMapCount = Math.max(1, ...report.maps.map(m => m.count));
    mapBreakdown.innerHTML = report.maps.map(m => {
      const w = Math.round((m.count / maxMapCount) * 100);
      const topList = m.topConditions.map(tc => `${tc.condition} (${tc.count})`).join(", ");
      return `
        <div>
          <div class="flex items-center justify-between text-xs mb-1">
            <span class="font-bold text-white">${m.map}</span>
            <span class="font-mono text-[11px] text-slate-300">${m.count} <span class="text-slate-500">(${m.sharePct.toFixed(1)}%) · ${m.distinctConditions} conds</span></span>
          </div>
          <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div class="bg-sky-400 h-full rounded-full" style="width: ${w}%"></div>
          </div>
          <div class="text-[10px] text-slate-500 mt-1 truncate" title="${topList}">Top: ${topList}</div>
        </div>
      `;
    }).join("");
  }

  function renderConcurrencyBreakdown(report) {
    const concBreakdown = document.getElementById("analyticsConcurrencyBreakdown");
    if (!concBreakdown) return;

    concBreakdown.innerHTML = report.concurrencyDistribution.map(cd => `
      <div class="flex items-center gap-3 text-xs">
        <span class="font-mono font-bold text-purple-300 w-16">${cd.concurrentCount} events</span>
        <div class="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
          <div class="bg-purple-400 h-full rounded-full" style="width: ${Math.max(2, cd.sharePct)}%"></div>
        </div>
        <span class="font-mono text-[11px] text-slate-400 w-20 text-right">${cd.hours}h (${cd.sharePct.toFixed(1)}%)</span>
      </div>
    `).join("");
  }

  function renderHeatmap(report, icons) {
    const heatmapEl = document.getElementById("analyticsHeatmapContainer");
    if (!heatmapEl) return;

    const { conditions, maps, cells, maxCell } = report.heatmap;
    if (conditions.length === 0 || maps.length === 0) {
      heatmapEl.innerHTML = `<div class="text-xs text-slate-500 py-4 text-center">No heatmap data available.</div>`;
      return;
    }

    const rowTotals = {};
    conditions.forEach(c => {
      rowTotals[c] = maps.reduce((s, m) => s + (cells[`${c}|||${m}`] || 0), 0);
    });
    const colTotals = {};
    maps.forEach(m => {
      colTotals[m] = conditions.reduce((s, c) => s + (cells[`${c}|||${m}`] || 0), 0);
    });

    const headerCols = maps.map(m => `<th class="py-2 px-2.5 text-center font-bold text-slate-300 whitespace-nowrap">${m}</th>`).join("");
    const rowsHtml = conditions.map(cond => {
      const icon = icons[cond] || "";
      const rowSum = rowTotals[cond] || 0;
      const cellsHtml = maps.map(m => {
        const val = cells[`${cond}|||${m}`] || 0;
        if (val === 0) {
          return `<td class="py-2 px-2 text-center font-mono text-[11px] text-slate-700">·</td>`;
        }
        let intensity = val / Math.max(1, maxCell);
        let display = String(val);
        if (heatmapMode === "row") {
          const pct = rowSum > 0 ? (val / rowSum) * 100 : 0;
          intensity = pct / 100;
          display = `${pct.toFixed(0)}%`;
        } else if (heatmapMode === "col") {
          const colSum = colTotals[m] || 0;
          const pct = colSum > 0 ? (val / colSum) * 100 : 0;
          intensity = pct / 100;
          display = `${pct.toFixed(0)}%`;
        }

        let bgCls = "bg-amber-500/15 text-amber-200 border-amber-500/20";
        if (intensity > 0.6) bgCls = "bg-amber-500/45 text-white font-bold border-amber-400/50";
        else if (intensity > 0.3) bgCls = "bg-amber-500/30 text-amber-100 font-semibold border-amber-500/35";

        return `
          <td class="p-1 text-center" title="${cond} on ${m}: ${val} events">
            <div class="py-1 px-2 rounded-lg border font-mono text-[11px] ${bgCls}">${display}</div>
          </td>
        `;
      }).join("");

      return `
        <tr class="hover:bg-slate-800/30 transition">
          <td class="py-2 px-2.5 whitespace-nowrap sticky left-0 bg-[#11131c]">
            <button onclick="navigateToDeepDive('${cond}')" class="flex items-center gap-2 text-left hover:text-amber-300 transition">
              ${icon ? `<img src="${icon}" class="w-4 h-4 rounded object-contain" alt="" onerror="this.style.display='none'">` : ""}
              <span class="font-semibold text-white">${cond}</span>
            </button>
          </td>
          ${cellsHtml}
          <td class="py-2 px-2.5 text-right font-mono font-bold text-slate-300">${rowSum}</td>
        </tr>
      `;
    }).join("");

    heatmapEl.innerHTML = `
      <table class="w-full text-left text-xs border-collapse">
        <thead>
          <tr class="border-b border-[var(--border)] text-[10px] uppercase tracking-wider text-[var(--muted)]">
            <th class="py-2 px-2.5 sticky left-0 bg-[#11131c]">Condition</th>
            ${headerCols}
            <th class="py-2 px-2.5 text-right">Total</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-800/50">
          ${rowsHtml}
        </tbody>
      </table>
    `;
  }

  root.AnalyticsUI = {
    setRegion,
    setRhythmMap,
    setPieMode,
    setPieCondition,
    sortConditions,
    setHeatmapMode,
    render
  };
})(typeof window !== "undefined" ? window : this);
