(function (root) {
  "use strict";

  let timeMode = "local";
  let lastEvents = [];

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

  function setTimeMode(mode) {
    timeMode = mode === "utc" ? "utc" : "local";
    const btnLocal = document.getElementById("btn-analytics-local");
    const btnUtc = document.getElementById("btn-analytics-utc");
    if (btnLocal && btnUtc) {
      const activeClasses = ["bg-amber-500/20", "text-amber-300", "border-amber-500/40", "font-bold"];
      const inactiveClasses = ["text-[var(--muted)]", "hover:text-white", "border-transparent", "font-semibold"];
      if (timeMode === "local") {
        btnLocal.classList.add(...activeClasses);
        btnLocal.classList.remove(...inactiveClasses);
        btnUtc.classList.remove(...activeClasses);
        btnUtc.classList.add(...inactiveClasses);
      } else {
        btnUtc.classList.add(...activeClasses);
        btnUtc.classList.remove(...inactiveClasses);
        btnLocal.classList.remove(...activeClasses);
        btnLocal.classList.add(...inactiveClasses);
      }
    }
    render(lastEvents);
  }

  function render(filteredEvents) {
    if (typeof root.AnalyticsInsights === "undefined") return;
    lastEvents = Array.isArray(filteredEvents) ? filteredEvents : [];
    const icons = root.CONDITION_ICONS || {};
    const report = root.AnalyticsInsights.buildAnalyticsReport(lastEvents, {
      useUtc: timeMode === "utc"
    });

    const badge = document.getElementById("analyticsDatasetBadge");
    if (badge) {
      badge.innerText = report.totalEvents === 0
        ? "0 events in filter"
        : `${report.totalEvents.toLocaleString()} events · ${report.uniqueDays} day${report.uniqueDays === 1 ? "" : "s"} · ${report.uniqueHours}h`;
    }

    renderKpis(report, icons);
    renderInsights(report);
    renderRhythmProfiles(report, icons);
    renderTopPairings(report, icons);
    renderDailyChart(report);
    renderConditionTable(report, icons);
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
    const rarestCond = report.conditions[report.conditions.length - 1];
    const topMap = report.maps[0];
    const topIcon = topCond && icons[topCond.condition]
      ? `<img src="${icons[topCond.condition]}" class="w-5 h-5 rounded object-contain bg-slate-900 border border-slate-700/60" alt="">`
      : "";

    kpiGrid.innerHTML = `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Total Recorded Events</div>
        <div class="text-2xl font-black text-white mt-1 font-mono">${report.totalEvents.toLocaleString()}</div>
        <div class="text-[11px] text-slate-400 mt-1">${report.avgPerHour.toFixed(2)} avg / active hour · ${report.avgPerDay.toFixed(1)} / day</div>
      </div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Most Frequent Condition</div>
        <div class="flex items-center gap-2 mt-1">
          ${topIcon}
          <span class="text-base font-black text-amber-300 truncate">${topCond ? topCond.condition : "—"}</span>
        </div>
        <div class="text-[11px] text-slate-400 mt-1">${topCond ? `${topCond.count} events (${topCond.sharePct.toFixed(1)}% share)` : "—"}</div>
      </div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Busiest Sector (Map)</div>
        <div class="text-base font-black text-sky-300 mt-1 truncate">${topMap ? topMap.map : "—"}</div>
        <div class="text-[11px] text-slate-400 mt-1">${topMap ? `${topMap.count} events (${topMap.sharePct.toFixed(1)}%) · ${topMap.distinctConditions} conditions` : "—"}</div>
      </div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Peak Concurrency</div>
        <div class="text-2xl font-black text-purple-300 mt-1 font-mono">${report.peakConcurrency.count}x</div>
        <div class="text-[11px] text-slate-400 mt-1">Simultaneous events in a single hour</div>
      </div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Rarest Condition</div>
        <div class="text-base font-black text-emerald-300 mt-1 truncate">${rarestCond ? rarestCond.condition : "—"}</div>
        <div class="text-[11px] text-slate-400 mt-1">${rarestCond ? `${rarestCond.count} events (${rarestCond.sharePct.toFixed(1)}% share)` : "—"}</div>
      </div>
    `;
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

  function renderRhythmProfiles(report, icons) {
    const container = document.getElementById("analyticsRhythmGrid");
    if (!container) return;

    if (!report.rhythmGroups || report.rhythmGroups.length === 0) {
      container.innerHTML = `<div class="col-span-full text-xs text-slate-500">No rhythm data available.</div>`;
      return;
    }

    container.innerHTML = report.rhythmGroups.map(group => {
      const cardCls = ACCENT_CARD_CLASSES[group.accent] || ACCENT_CARD_CLASSES.slate;
      const badgeCls = RHYTHM_BADGE_CLASSES[group.accent] || RHYTHM_BADGE_CLASSES.slate;
      const itemsHtml = group.conditions.map(c => {
        const icon = icons[c.condition]
          ? `<img src="${icons[c.condition]}" class="w-4 h-4 rounded object-contain flex-shrink-0" alt="" onerror="this.style.display='none'">`
          : "";
        const topGapText = c.topGaps && c.topGaps.length > 0
          ? c.topGaps.slice(0, 2).map(g => `${g.gapHours}h (${g.occurrences}×)`).join(", ")
          : "—";
        const avgText = c.avgCooldownHours !== null ? `Ø ${c.avgCooldownHours.toFixed(1)}h` : "1×";

        return `
          <div onclick="navigateToDeepDive('${c.condition}')" class="flex items-center justify-between gap-2 bg-slate-950/60 hover:bg-slate-900 border border-slate-800/80 rounded-lg px-2.5 py-1.5 cursor-pointer transition">
            <div class="flex items-center gap-2 min-w-0">
              ${icon}
              <span class="text-xs font-semibold text-white truncate">${c.condition}</span>
            </div>
            <div class="text-right flex-shrink-0">
              <span class="text-[11px] font-mono font-bold text-slate-200">${avgText}</span>
              <span class="text-[10px] font-mono text-slate-400 ml-1.5 hidden sm:inline">· ${topGapText}</span>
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
      return `
        <div class="flex-1 min-w-[14px] h-full flex flex-col justify-end items-center group" title="${d.date} — ${d.count} events">
          <div class="w-full rounded-t bg-emerald-500/75 hover:bg-emerald-400 transition-all" style="height: ${pct}%"></div>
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
    condBody.innerHTML = report.conditions.map(c => {
      const icon = icons[c.condition] || "";
      const barW = Math.round((c.count / maxCondCount) * 100);
      const avgGap = c.avgCooldownHours !== null ? `${c.avgCooldownHours.toFixed(1)}h` : "—";
      const minMax = c.minGapHours !== null ? `${c.minGapHours.toFixed(0)}h / ${c.maxGapHours.toFixed(0)}h` : "—";
      const topGapsHtml = c.topGaps && c.topGaps.length > 0
        ? c.topGaps.slice(0, 2).map(g => `<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">${g.gapHours}h (${g.occurrences}×)</span>`).join(" ")
        : "—";
      const rhythmBadgeCls = RHYTHM_BADGE_CLASSES[(c.rhythmProfile && c.rhythmProfile.accent) || "slate"] || RHYTHM_BADGE_CLASSES.slate;
      const rhythmLabel = c.rhythmProfile ? c.rhythmProfile.short : "—";

      return `
        <tr class="hover:bg-slate-800/40 transition cursor-pointer" onclick="navigateToDeepDive('${c.condition}')">
          <td class="py-2.5 px-2 whitespace-nowrap">
            <div class="flex items-center gap-2">
              ${icon ? `<img src="${icon}" class="w-5 h-5 rounded object-contain bg-slate-900 border border-slate-700/60" alt="" onerror="this.style.display='none'">` : ""}
              <span class="font-bold text-white hover:text-amber-300 transition">${c.condition}</span>
            </div>
          </td>
          <td class="py-2.5 px-2 text-right font-mono font-bold text-white">${c.count}</td>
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
          <td class="py-2.5 px-2 text-right font-mono text-slate-300">${c.mapCount}</td>
        </tr>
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

    const headerCols = maps.map(m => `<th class="py-2 px-2.5 text-center font-bold text-slate-300 whitespace-nowrap">${m}</th>`).join("");
    const rowsHtml = conditions.map(cond => {
      const icon = icons[cond] || "";
      const rowSum = maps.reduce((s, m) => s + (cells[`${cond}|||${m}`] || 0), 0);
      const activeMapsForCond = maps.filter(m => (cells[`${cond}|||${m}`] || 0) > 0).length;
      const cellsHtml = maps.map(m => {
        const val = cells[`${cond}|||${m}`] || 0;
        if (val === 0) {
          return `<td class="py-2 px-2 text-center font-mono text-[11px] text-slate-700">·</td>`;
        }
        const intensity = val / Math.max(1, maxCell);
        let bgCls = "bg-amber-500/15 text-amber-200 border-amber-500/20";
        if (intensity > 0.65) bgCls = "bg-amber-500/45 text-white font-bold border-amber-400/50";
        else if (intensity > 0.35) bgCls = "bg-amber-500/30 text-amber-100 font-semibold border-amber-500/35";
        return `
          <td class="p-1 text-center">
            <div class="py-1 px-2 rounded-lg border font-mono text-[11px] ${bgCls}">${val}</div>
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
    setTimeMode,
    render
  };
})(typeof window !== "undefined" ? window : this);
