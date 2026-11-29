(function (global) {
  'use strict';

  // Season 6 weekly trials snapshot from MetaForge (auto-updated weekly via GitHub Actions)
  const EMBEDDED_S6_TRIALS = [{"week":1,"start":1791460800,"end":1791885600,"state":"past","trials":[{"id":"4DEgq8yC","name":"Damage ARC enemies using a Stiletto","type":"Damage","multiplier":1.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-enemies-using-stiletto.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-enemies-using-a-stiletto"},{"id":"DJyEiet8","name":"Damage flying ARC enemies using Light Impact Grenades","type":"Damage","multiplier":2,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-flying-arc-enemies-using-light-impact-grenades.webp","guide_link":"https://metaforge.app/arc-raiders/damage-flying-arc-enemies-using-light-impact-grenades"},{"id":"1kTaGoiq","name":"Open Containers","type":"Interact","multiplier":75,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-on-pendola-pass"},{"id":"yy1VzhpI","name":"Destroy Skulkers","type":"KillEnemy","multiplier":500,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-skulkers-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/destroy-skulkers"},{"id":"MgCfPn5P","name":"Search frozen Raider Caches","type":"Interact","multiplier":800,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-frozen-raider-caches-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/search-frozen-raider-caches-on-pendola-pass"}]},{"week":2,"start":1791892800,"end":1792490400,"state":"past","trials":[{"id":"4uLNuDa6","name":"Open Containers in the Commissary Supermarket","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-commissary-supermarket-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-the-commissary-supermarket"},{"id":"hmll6eiA","name":"Harvest plants","type":"Interact","multiplier":250,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/harvest-plants.webp","guide_link":"https://metaforge.app/arc-raiders/harvest-plants"},{"id":"L94qofvT","name":"Damage Bullies","type":"Damage","multiplier":1.3,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-bullies-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/damage-bullies"},{"id":"qQNH5uzy","name":"Deal Damage using Skulker Targeter","type":"Damage","multiplier":5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-skulker-targeter.webp","guide_link":"https://metaforge.app/arc-raiders/deal-damage-using-skulker-targeter"},{"id":"hSJJh0x7","name":"Damage ARC using a Bantam","type":"Damage","multiplier":2,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-using-a-bantam.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-a-bantam"}]},{"week":3,"start":1792497600,"end":1793095200,"state":"past","trials":[{"id":"6QjLnaya","name":"Destroy Ticks, Pops and Fireballs using a Stiletto","type":"KillEnemy","multiplier":200,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-ticks-pops-and-fireballs-using-a-stiletto.webp","guide_link":"https://metaforge.app/arc-raiders/destroy-ticks-pops-and-fireballs-using-a-stiletto"},{"id":"jyPCh3FB","name":"Search kitchen cabinets","type":"Interact","multiplier":250,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-kitchen-cabinets.webp","guide_link":"https://metaforge.app/arc-raiders/search-kitchen-cabinets"},{"id":"EEuzcXDB","name":"Damage ARC enemies using a Rascal","type":"Damage","multiplier":0.7,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-enemies-using-a-rascal.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-rascal"},{"id":"LAb3SC5I","name":"Deal damage using a Bully Fragmenter","type":"Damage","multiplier":2,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-a-bully-fragmenter.webp","guide_link":"https://metaforge.app/arc-raiders/deal-damage-using-a-bully-fragmenter"},{"id":"vMPfVNs9","name":"Open Containers in Old Town","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-old-town-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-old-town-on-pendola-pass"}]},{"week":4,"start":1793102400,"end":1793700000,"state":"past","trials":[{"id":"UDJHPID4","name":"Damage ARC using a Blaze Grenade","type":"Damage","multiplier":1.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-using-a-blaze-grenade.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-blaze-grenade"},{"id":"7y19Xd3l","name":"Search Backpacks","type":"Interact","multiplier":1000,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-backpacks.webp","guide_link":"https://metaforge.app/arc-raiders/search-backpacks"},{"id":"uOZS5a8Z","name":"Damage flying ARC enemies using Medium Ammo Weapons","type":"Damage","multiplier":1.3,"milestones":[1000,2000,3000],"map_names":[],"image_url":"","guide_link":null},{"id":"d9bPJuXx","name":"Search Husks","type":"Interact","multiplier":400,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-husks-on-pendola-pass-v2.webp","guide_link":"https://metaforge.app/arc-raiders/search-husks-on-pendola-pass"},{"id":"0pZHkXCl","name":"Damage ARC enemies using a Deadline","type":"Damage","multiplier":0.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-enemies-using-a-deadline.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-enemies-using-the-deadline"}]},{"week":5,"start":1793707200,"end":1794304800,"state":"past","trials":[{"id":"7Ncabehg","name":"Damage ARC Turbines","type":"Damage","multiplier":1.2,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-turbines.webp","guide_link":"https://metaforge.app/arc-raiders/damage-turbines"},{"id":"ZA2WpmAp","name":"Search ARC Couriers","type":"Interact","multiplier":500,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-arc-couriers-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/search-arc-couriers-on-pendola-pass"},{"id":"XUirqWfM","name":"Damage Comets","type":"Damage","multiplier":4,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-comets.webp","guide_link":"https://metaforge.app/arc-raiders/damage-comets"},{"id":"yRQlDh12","name":"Damage Queens or Matriarchs","type":"Damage","multiplier":0.7,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-queens-or-matriarchs.webp","guide_link":"https://metaforge.app/arc-raiders/damage-queens-or-matriarchs"},{"id":"Vu6JglJo","name":"Search Husks","type":"Interact","multiplier":400,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-husks.webp","guide_link":"https://metaforge.app/arc-raiders/search-husks"}]},{"week":6,"start":1794312000,"end":1794909600,"state":"past","trials":[{"id":"rVs4qaTl","name":"Damage ARC enemies using the Hullcracker","type":"Damage","multiplier":0.8,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-enemies-using-the-hullcracker.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-the-hullcracke"},{"id":"kc2Mpn7b","name":"Damage ARC enemies","type":"Damage","multiplier":0.7,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-enemies.webp","guide_link":"https://metaforge.app/arc-raiders/damage-any-arc-enemies"},{"id":"lOY9CTe2","name":"Open Containers","type":"Interact","multiplier":75,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-within-the-spaceport-walls"},{"id":"ItNsQTLl","name":"Search destroyed ARC","type":"Interact","multiplier":120,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-destroyed-arc.webp","guide_link":"https://metaforge.app/arc-raiders/loot-arc-enemies"},{"id":"lvOuGi5s","name":"Deal melee damage to ARC enemies","type":"Damage","multiplier":7.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/dealmeleedamagetoarcenemies2.webp","guide_link":"https://metaforge.app/arc-raiders/deal-melee-damage-to-arc-enemies"}]},{"week":7,"start":1794916800,"end":1795514400,"state":"past","trials":[{"id":"2c0ak8O2","name":"Open containers in Cielo Sereno Observatory","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-cielo-sereno-observatory-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-cielo-sereno-observatory"},{"id":"I5r7exx6","name":"Loot Weapon Crates","type":"Interact","multiplier":1000,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https:////static.metaforge.app/arc-raiders/weekly-trials/lootweaponcrates.webp","guide_link":"https://metaforge.app/arc-raiders/loot-weapon-crates"},{"id":"zXHVjlhl","name":"Destroy ARC thrusters","type":"DestroyConstructablePart","multiplier":200,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-arc-thrusters.webp","guide_link":"https://metaforge.app/arc-raiders/destroy-arc-thrusters"},{"id":"T2wZ6r0i","name":"Destroy ground ARC","type":"KillEnemy","multiplier":250,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-ground-arc.webp","guide_link":"https://metaforge.app/arc-raiders/destroy-ground-arc"},{"id":"aRD3FQIT","name":"Deal Damage using Heavy Ammo weapons","type":"Damage","multiplier":1,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-heavy-ammo-weapons.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-heavy-ammo-weapons"}]},{"week":8,"start":1795521600,"end":1796119200,"state":"active","trials":[{"id":"uuvThBYK","name":"Destroy Leaper legs","type":"DestroyConstructablePart","multiplier":500,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-leaper-legs.webp","guide_link":"https://metaforge.app/arc-raiders/destroy-leaper-legs"},{"id":"XCtdUK33","name":"Deal damage using Shotguns","type":"Damage","multiplier":1,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-shotguns.webp","guide_link":"https://metaforge.app/arc-raiders/deal-damage-using-shotguns"},{"id":"qLuwio4N","name":"Damage Leapers","type":"Damage","multiplier":1.6,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-leapers.webp","guide_link":"https://metaforge.app/arc-raiders/damage-leapers"},{"id":"hmll6eiA","name":"Harvest plants","type":"Interact","multiplier":250,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/harvest-plants.webp","guide_link":"https://metaforge.app/arc-raiders/harvest-plants"},{"id":"P98bMGGa","name":"Open containers in Railyard","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-railyard-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-railyard"}]},{"week":9,"start":1796126400,"end":1796724000,"state":"upcoming","trials":[{"id":"IAaqUH7w","name":"Search Lockers","type":"Interact","multiplier":160,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/weekly-trials/searchlockers2.webp","guide_link":"https://metaforge.app/arc-raiders/search-lockers"},{"id":"8W5ljZZA","name":"Destroy Flying ARC","type":"KillEnemy","multiplier":250,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-flying-arc.webp","guide_link":null},{"id":"MFz5Ygqb","name":"Open containers in Almatera Station","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-almatera-station-on-pendola-pass.webp","guide_link":null},{"id":"Mi9lP1EU","name":"Deal damage using single Bully Fragmenter","type":"MaxDamage","multiplier":10,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-single-bully-fragmenter.webp","guide_link":null},{"id":"TPul6E4j","name":"Deal Damage using Kettle","type":"Damage","multiplier":1.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-kettle.webp","guide_link":null}]}];

  const TRIAL_CONDITION_SYNERGIES = [
    {
      test: (name) => /plant|harvest/i.test(name),
      conditions: ['Lush Blooms'],
      reason: 'Increases plant & flora spawns'
    },
    {
      test: (name) => /frozen/i.test(name),
      conditions: ['Cold Snap', 'Uncovered Caches'],
      reason: 'Frozen environment & cache spawns'
    },
    {
      test: (name) => /cache/i.test(name),
      conditions: ['Uncovered Caches'],
      reason: 'Directly reveals Raider Caches'
    },
    {
      test: (name) => /husk/i.test(name),
      conditions: ['Husk Graveyard'],
      reason: 'High density of searchable ARC Husks'
    },
    {
      test: (name) => /probe|courier/i.test(name),
      conditions: ['Prospecting Probes'],
      reason: 'Spawns additional ARC Probes & Couriers'
    },
    {
      test: (name) => /queen|matriarch/i.test(name),
      conditions: ['Matriarch', 'Harvester'],
      reason: 'Boss / Harvester encounter conditions'
    },
    {
      test: (name) => /leaper|flying|wasp|snitch|thruster|arc/i.test(name),
      conditions: ['ARC Frigate', 'Electromagnetic Storm', 'Night Raid'],
      reason: 'Elevated ARC activity & spawns'
    },
    {
      test: (name) => /container|locker|crate|backpack|cabinet|computer/i.test(name),
      conditions: ['Night Raid', 'Hidden Bunker', 'Locked Gate', 'Launch Tower Loot'],
      reason: 'High-value container & loot zones'
    }
  ];

  function parseEventUtcMs(ev) {
    if (!ev || !ev.startTime) return NaN;
    const raw = String(ev.startTime);
    return Date.parse(raw.endsWith('Z') ? raw : raw + 'Z');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDateRange(startSec, endSec) {
    const fmt = (sec) => new Date(sec * 1000).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC'
    });
    return `${fmt(startSec)} – ${fmt(endSec)}`;
  }

  function formatMilestoneTargets(trial) {
    const mult = Number(trial.multiplier) || 1;
    const ms = Array.isArray(trial.milestones) ? trial.milestones : [];
    if (!ms.length) return '';
    return ms.map((pts, idx) => {
      const stars = '★'.repeat(idx + 1);
      const count = mult > 0 ? Math.round((pts / mult) * 10) / 10 : pts;
      return `<span class="px-1.5 py-0.5 rounded bg-slate-900/90 border border-slate-700/70 text-[10px] font-mono text-slate-300" title="${pts} pts">${stars} ${count}</span>`;
    }).join(' ');
  }

  function findTrialSynergies(trial) {
    const name = (trial && trial.name) || '';
    const seen = new Set();
    const matches = [];
    for (const rule of TRIAL_CONDITION_SYNERGIES) {
      if (rule.test(name)) {
        for (const cond of rule.conditions) {
          if (!seen.has(cond)) {
            seen.add(cond);
            matches.push({ condition: cond, reason: rule.reason });
          }
        }
      }
    }
    return matches.slice(0, 3);
  }

  function buildCorrelationModel(weeks, events) {
    const eventsWithTs = (events || [])
      .map((e) => ({ event: e, ts: parseEventUtcMs(e) }))
      .filter((x) => !Number.isNaN(x.ts));

    const allConditions = Array.from(new Set(eventsWithTs.map((x) => x.event.condition).filter(Boolean))).sort();
    const totalEvents = eventsWithTs.length;

    const baselineCounts = {};
    for (const c of allConditions) baselineCounts[c] = 0;
    for (const x of eventsWithTs) {
      if (x.event.condition) baselineCounts[x.event.condition] = (baselineCounts[x.event.condition] || 0) + 1;
    }

    const weekSummaries = weeks.map((w) => {
      const startMs = w.start * 1000;
      const endMs = w.end * 1000;
      const wEvents = eventsWithTs.filter((x) => x.ts >= startMs && x.ts < endMs).map((x) => x.event);
      const counts = {};
      const mapsByCond = {};
      for (const c of allConditions) counts[c] = 0;
      for (const e of wEvents) {
        if (!e.condition) continue;
        counts[e.condition] = (counts[e.condition] || 0) + 1;
        if (!mapsByCond[e.condition]) mapsByCond[e.condition] = {};
        if (e.map) mapsByCond[e.condition][e.map] = (mapsByCond[e.condition][e.map] || 0) + 1;
      }

      const conditionBreakdown = allConditions.map((c) => {
        const count = counts[c] || 0;
        const pct = wEvents.length ? (count / wEvents.length) * 100 : 0;
        const basePct = totalEvents ? ((baselineCounts[c] || 0) / totalEvents) * 100 : 0;
        const deltaPp = pct - basePct;
        return {
          condition: c,
          count,
          pct,
          basePct,
          deltaPp,
          maps: mapsByCond[c] || {}
        };
      }).sort((a, b) => b.deltaPp - a.deltaPp || b.count - a.count);

      const trialCorrelations = (w.trials || []).map((t) => {
        const synergies = findTrialSynergies(t);
        const enriched = synergies.map((s) => {
          const item = conditionBreakdown.find((c) => c.condition === s.condition);
          const mapCount = (t.map_names && t.map_names.length && item)
            ? t.map_names.reduce((sum, m) => sum + (item.maps[m] || 0), 0)
            : null;
          return {
            condition: s.condition,
            reason: s.reason,
            count: item ? item.count : 0,
            pct: item ? item.pct : 0,
            deltaPp: item ? item.deltaPp : 0,
            mapCount
          };
        });

        const mapSpecificConditions = (t.map_names && t.map_names.length && wEvents.length)
          ? Object.entries(
              wEvents
                .filter((e) => t.map_names.includes(e.map) && e.condition)
                .reduce((acc, e) => {
                  acc[e.condition] = (acc[e.condition] || 0) + 1;
                  return acc;
                }, {})
            )
              .map(([condition, count]) => ({ condition, count }))
              .sort((a, b) => b.count - a.count)
          : [];

        const avgDeltaPp = enriched.length
          ? enriched.reduce((sum, x) => sum + x.deltaPp, 0) / enriched.length
          : null;

        let verdict = { label: 'General / Weapon', cls: 'bg-slate-800 text-slate-300 border-slate-700' };
        if (avgDeltaPp !== null) {
          if (avgDeltaPp >= 1.0) {
            verdict = { label: 'Boosted This Week', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' };
          } else if (avgDeltaPp <= -1.0) {
            verdict = { label: 'Lower Than Avg', cls: 'bg-rose-500/15 text-rose-300 border-rose-500/30' };
          } else {
            verdict = { label: 'Normal Rotation', cls: 'bg-amber-500/15 text-amber-300 border-amber-500/30' };
          }
        }

        return {
          trial: t,
          matching: enriched,
          mapSpecificConditions,
          avgDeltaPp,
          verdict
        };
      });

      return {
        ...w,
        eventCount: wEvents.length,
        hasTelemetry: wEvents.length > 0,
        counts,
        conditionBreakdown,
        trialCorrelations
      };
    });

    const coveredWeeks = weekSummaries.filter((w) => w.hasTelemetry);

    const matrixRows = allConditions.map((c) => {
      const baseCount = baselineCounts[c] || 0;
      const basePct = totalEvents ? (baseCount / totalEvents) * 100 : 0;
      const cells = coveredWeeks.map((w) => {
        const count = w.counts[c] || 0;
        const pct = w.eventCount ? (count / w.eventCount) * 100 : 0;
        return {
          week: w.week,
          count,
          pct,
          deltaPp: pct - basePct
        };
      });

      let peakCell = null;
      let minPct = Infinity;
      let maxPct = -Infinity;
      for (const cell of cells) {
        if (!peakCell || cell.pct > peakCell.pct) peakCell = cell;
        if (cell.pct < minPct) minPct = cell.pct;
        if (cell.pct > maxPct) maxPct = cell.pct;
      }

      return {
        condition: c,
        baseCount,
        basePct,
        cells,
        peakWeek: peakCell ? peakCell.week : null,
        peakPct: peakCell ? peakCell.pct : 0,
        spreadPp: cells.length ? maxPct - minPct : 0
      };
    }).sort((a, b) => b.spreadPp - a.spreadPp || b.baseCount - a.baseCount);

    // Top positive spikes across covered weeks
    const allSpikes = [];
    for (const w of coveredWeeks) {
      for (const item of w.conditionBreakdown) {
        allSpikes.push({
          week: w.week,
          state: w.state,
          trials: w.trials,
          ...item
        });
      }
    }
    const topSpikes = [...allSpikes].sort((a, b) => b.deltaPp - a.deltaPp).slice(0, 6);
    const exclusiveConditions = matrixRows.filter((r) => {
      const nonZero = r.cells.filter((c) => c.count > 0);
      return nonZero.length === 1 && r.baseCount >= 5;
    });

    return {
      totalEvents,
      allConditions,
      weekSummaries,
      coveredWeeks,
      matrixRows,
      topSpikes,
      exclusiveConditions
    };
  }

  let s6Weeks = EMBEDDED_S6_TRIALS;
  let selectedWeekNum = 8;
  let lastAllEvents = [];
  let syncStatusText = 'Season 6 Snapshot · Weekly Auto-Sync';

  function getConditionIcon(cond) {
    return (global.CONDITION_ICONS && global.CONDITION_ICONS[cond]) || '';
  }

  function renderKpis(model) {
    const el = document.getElementById('trialsKpiContainer');
    if (!el) return;

    const topSpike = model.topSpikes[0];
    const activeWeek = model.weekSummaries.find((w) => w.state === 'active') || model.coveredWeeks[model.coveredWeeks.length - 1];
    const exclusive = model.exclusiveConditions[0];

    el.innerHTML = `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[11px] uppercase tracking-wider text-[var(--muted)] font-semibold">Covered S6 Weeks</div>
        <div class="mt-1.5 text-2xl font-black text-white">${model.coveredWeeks.length} <span class="text-sm font-semibold text-slate-400">/ ${model.weekSummaries.length} weeks</span></div>
        <div class="mt-1 text-xs text-emerald-400 font-mono">
          ${model.coveredWeeks.map((w) => `W${w.week} (${w.eventCount})`).join(' · ') || 'No event logs'}
        </div>
      </div>

      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[11px] uppercase tracking-wider text-[var(--muted)] font-semibold">Strongest Condition Spike</div>
        <div class="mt-1.5 text-xl font-black text-amber-400 truncate">${topSpike ? escapeHtml(topSpike.condition) : '—'}</div>
        <div class="mt-1 text-xs text-slate-300 font-mono">
          ${topSpike ? `S6W${topSpike.week}: +${topSpike.deltaPp.toFixed(1)}pp (${topSpike.pct.toFixed(1)}% vs ${topSpike.basePct.toFixed(1)}%)` : '—'}
        </div>
      </div>

      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[11px] uppercase tracking-wider text-[var(--muted)] font-semibold">Week-Exclusive Condition</div>
        <div class="mt-1.5 text-xl font-black text-cyan-300 truncate">${exclusive ? escapeHtml(exclusive.condition) : 'None'}</div>
        <div class="mt-1 text-xs text-slate-300 font-mono">
          ${exclusive ? `100% of ${exclusive.baseCount} events in S6W${exclusive.peakWeek}` : 'All conditions span multiple weeks'}
        </div>
      </div>

      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 shadow-lg">
        <div class="text-[11px] uppercase tracking-wider text-[var(--muted)] font-semibold">Active Week Spotlight</div>
        <div class="mt-1.5 text-2xl font-black text-emerald-400">${activeWeek ? `Season 6 · W${activeWeek.week}` : '—'}</div>
        <div class="mt-1 text-xs text-slate-300 truncate">
          ${activeWeek ? `${formatDateRange(activeWeek.start, activeWeek.end)} · ${activeWeek.trials.length} Trials` : '—'}
        </div>
      </div>
    `;
  }

  function renderWeekSelector(model) {
    const el = document.getElementById('trialsWeekSelector');
    if (!el) return;

    el.innerHTML = model.weekSummaries.map((w) => {
      const isSelected = w.week === selectedWeekNum;
      const stateDot = w.hasTelemetry
        ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>'
        : '<span class="w-1.5 h-1.5 rounded-full bg-slate-600"></span>';
      const stateTag = w.state === 'active'
        ? '<span class="text-[9px] uppercase px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Active</span>'
        : w.state === 'upcoming'
          ? '<span class="text-[9px] uppercase px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">Next</span>'
          : '';

      const cls = isSelected
        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
        : 'bg-slate-900/70 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white';

      return `
        <button onclick="TrialsCorrelationUI.selectWeek(${w.week})" class="px-3 py-2 rounded-xl border text-xs font-bold transition flex items-center gap-2 whitespace-nowrap ${cls}">
          ${stateDot}
          <span>Week ${w.week}</span>
          ${stateTag}
        </button>
      `;
    }).join('');
  }

  function renderWeekDetail(model) {
    const el = document.getElementById('trialsWeekDetailContainer');
    if (!el) return;

    const w = model.weekSummaries.find((x) => x.week === selectedWeekNum) || model.weekSummaries[0];
    if (!w) {
      el.innerHTML = '<div class="text-sm text-slate-400">No Season 6 trial data available.</div>';
      return;
    }

    const trialsHtml = w.trials.map((t) => {
      const synergies = findTrialSynergies(t);
      const synHtml = synergies.length
        ? synergies.map((s) => {
            const icon = getConditionIcon(s.condition);
            const weekItem = w.conditionBreakdown.find((c) => c.condition === s.condition);
            const statBadge = w.hasTelemetry && weekItem
              ? `<span class="font-mono text-[10px] ${weekItem.deltaPp >= 0 ? 'text-emerald-300' : 'text-rose-300'}">${weekItem.count}× (${weekItem.deltaPp >= 0 ? '+' : ''}${weekItem.deltaPp.toFixed(1)}pp)</span>`
              : '';
            return `
              <button onclick="navigateToDeepDive('${escapeHtml(s.condition)}')" class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-900/90 border border-slate-700/80 hover:border-amber-400/60 text-[11px] text-slate-200 transition" title="${escapeHtml(s.reason)}">
                ${icon ? `<img src="${icon}" alt="" class="w-3.5 h-3.5 rounded object-contain">` : ''}
                <span>${escapeHtml(s.condition)}</span>
                ${statBadge}
              </button>
            `;
          }).join('')
        : '<span class="text-[11px] text-slate-500">General / weapon-based trial</span>';

      const mapsHtml = (t.map_names && t.map_names.length)
        ? t.map_names.map((m) => `<span class="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] font-semibold">${escapeHtml(m)}</span>`).join(' ')
        : '';

      return `
        <div class="bg-slate-950/70 border border-slate-800/90 rounded-xl p-3.5 flex flex-col sm:flex-row items-start gap-3.5">
          ${t.image_url ? `<img src="${escapeHtml(t.image_url)}" alt="${escapeHtml(t.name)}" class="w-full sm:w-36 h-24 rounded-xl object-contain bg-slate-900/90 p-1 border border-slate-700/60 shrink-0" onerror="this.style.display='none'">` : ''}
          <div class="min-w-0 flex-1 w-full">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="text-sm font-bold text-white leading-snug">${escapeHtml(t.name)}</div>
                <div class="mt-1 flex flex-wrap items-center gap-1.5">
                  <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-mono">${escapeHtml(t.type || 'Trial')}</span>
                  <span class="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 text-[10px] font-mono">${escapeHtml(t.multiplier)} pts/unit</span>
                  ${mapsHtml}
                </div>
              </div>
              ${t.guide_link ? `<a href="${escapeHtml(t.guide_link)}" target="_blank" rel="noopener noreferrer" class="text-[11px] text-amber-400 hover:text-amber-300 font-semibold whitespace-nowrap">Guide ↗</a>` : ''}
            </div>
            <div class="mt-2 flex flex-wrap items-center gap-1.5">
              ${formatMilestoneTargets(t)}
            </div>
            <div class="mt-2.5 pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5">
              <span class="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mr-1" title="Map conditions that naturally help complete this trial">Matching Conditions:</span>
              ${synHtml}
            </div>
          </div>
        </div>
      `;
    }).join('');

    let conditionsPanelHtml = '';
    if (w.hasTelemetry) {
      const topConditions = w.conditionBreakdown.filter((c) => c.count > 0 || Math.abs(c.deltaPp) >= 1.5);
      conditionsPanelHtml = `
        <div class="space-y-2 max-h-[540px] overflow-y-auto pr-1 timeline-scroll">
          ${topConditions.map((c) => {
            const icon = getConditionIcon(c.condition);
            const deltaCls = c.deltaPp > 0.5 ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' : c.deltaPp < -0.5 ? 'text-rose-400 bg-rose-500/10 border-rose-500/30' : 'text-slate-300 bg-slate-800/80 border-slate-700';
            const barWidth = Math.min(100, Math.round(c.pct * 3.5));
            const mapSummary = Object.entries(c.maps)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 3)
              .map(([m, cnt]) => `${m} (${cnt})`)
              .join(', ');

            return `
              <div class="bg-slate-950/70 border border-slate-800/90 rounded-xl p-3 hover:border-slate-700 transition">
                <div class="flex items-center justify-between gap-2">
                  <button onclick="navigateToDeepDive('${escapeHtml(c.condition)}')" class="flex items-center gap-2 text-left hover:text-amber-400 transition min-w-0">
                    ${icon ? `<img src="${icon}" alt="" class="w-5 h-5 rounded object-contain bg-slate-900 border border-slate-700/60 shrink-0">` : ''}
                    <span class="text-xs font-bold text-white truncate">${escapeHtml(c.condition)}</span>
                  </button>
                  <div class="flex items-center gap-2 shrink-0">
                    <span class="text-xs font-mono text-slate-300">${c.count}× <span class="text-slate-500">(${c.pct.toFixed(1)}%)</span></span>
                    <span class="px-2 py-0.5 rounded-md border text-[11px] font-mono font-bold ${deltaCls}" title="Percentage points vs. overall baseline average (${c.basePct.toFixed(1)}%)">
                      ${c.deltaPp >= 0 ? '+' : ''}${c.deltaPp.toFixed(1)}pp
                    </span>
                  </div>
                </div>
                <div class="mt-2 h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div class="h-full ${c.deltaPp >= 0 ? 'bg-emerald-400/80' : 'bg-slate-500/80'} rounded-full" style="width: ${barWidth}%"></div>
                </div>
                <div class="mt-1.5 flex items-center justify-between text-[10px] text-slate-400">
                  <span class="truncate">${mapSummary ? escapeHtml(mapSummary) : '0 occurrences this week'}</span>
                  <span class="font-mono shrink-0 ml-2">Base: ${c.basePct.toFixed(1)}%</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      conditionsPanelHtml = `
        <div class="bg-slate-950/60 border border-dashed border-slate-700 rounded-xl p-6 text-center">
          <div class="text-sm font-bold text-slate-300">No Map Condition Telemetry for Season 6 Week ${w.week}</div>
          <p class="mt-1.5 text-xs text-slate-400 max-w-md mx-auto">
            Recorded map condition logs cover <span class="text-amber-300 font-mono">Nov 11 – Dec 1</span> (Season 6 Weeks 6, 7, and 8).
            You can still review Week ${w.week}'s 5 trials and their expected condition synergies on the left.
          </p>
        </div>
      `;
    }

    const perWeekTableHtml = w.hasTelemetry ? `
      <div class="mb-5 bg-slate-950/70 border border-slate-800/90 rounded-2xl p-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
              Week ${w.week} Trial-by-Trial Condition Correlation
            </h4>
            <p class="text-[11px] text-slate-400">
              Direct alignment of Week ${w.week}'s 5 unique trials against the Map Conditions that actually ran during ${formatDateRange(w.start, w.end)}.
            </p>
          </div>
          <span class="text-[11px] font-mono text-slate-400 shrink-0">${w.eventCount} recorded events</span>
        </div>
        <div class="overflow-x-auto timeline-scroll">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="border-b border-slate-800 text-[10px] uppercase tracking-wider text-slate-400">
              <tr>
                <th class="py-2 px-2.5">Week ${w.week} Trial</th>
                <th class="py-2 px-2.5">Matching Conditions (Week ${w.week} Count &amp; Shift)</th>
                <th class="py-2 px-2.5">Map-Specific Conditions</th>
                <th class="py-2 px-2.5 text-right">Weekly Alignment</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800/70">
              ${(w.trialCorrelations || []).map((tc) => {
                const matchHtml = tc.matching.length
                  ? tc.matching.map((m) => {
                      const icon = getConditionIcon(m.condition);
                      const dCls = m.deltaPp >= 0.5 ? 'text-emerald-300' : m.deltaPp <= -0.5 ? 'text-rose-300' : 'text-slate-300';
                      return `
                        <button onclick="navigateToDeepDive('${escapeHtml(m.condition)}')" class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700/70 hover:border-amber-400/60 text-[11px] mr-1 mb-1 transition" title="${escapeHtml(m.reason)}">
                          ${icon ? `<img src="${icon}" alt="" class="w-3.5 h-3.5 rounded object-contain">` : ''}
                          <span class="text-slate-200">${escapeHtml(m.condition)}</span>
                          <span class="font-mono text-[10px] ${dCls}">${m.count}× (${m.deltaPp >= 0 ? '+' : ''}${m.deltaPp.toFixed(1)}pp)</span>
                        </button>
                      `;
                    }).join('')
                  : '<span class="text-[11px] text-slate-500">General / Weapon-based</span>';

                const mapCondHtml = tc.mapSpecificConditions.length
                  ? tc.mapSpecificConditions.slice(0, 3).map((mc) => `<span class="inline-block px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700/70 text-[10px] font-mono text-slate-300 mr-1 mb-1">${escapeHtml(mc.condition)} (${mc.count}×)</span>`).join('')
                  : `<span class="text-[11px] text-slate-500">${(tc.trial.map_names && tc.trial.map_names.length) ? escapeHtml(tc.trial.map_names.join(', ')) : 'All Maps'}</span>`;

                return `
                  <tr class="hover:bg-slate-800/30 transition">
                    <td class="py-2.5 px-2.5 font-semibold text-white">${escapeHtml(tc.trial.name)}</td>
                    <td class="py-2.5 px-2.5">${matchHtml}</td>
                    <td class="py-2.5 px-2.5">${mapCondHtml}</td>
                    <td class="py-2.5 px-2.5 text-right whitespace-nowrap">
                      <span class="px-2 py-0.5 rounded-md border text-[10px] font-bold ${tc.verdict.cls}">
                        ${escapeHtml(tc.verdict.label)}${tc.avgDeltaPp !== null ? ` (${tc.avgDeltaPp >= 0 ? '+' : ''}${tc.avgDeltaPp.toFixed(1)}pp)` : ''}
                      </span>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    ` : '';

    el.innerHTML = `
      ${perWeekTableHtml}
      <div class="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div class="xl:col-span-7 space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-white flex items-center gap-2">
              <span>🏆</span>
              <span>Season 6, Week ${w.week} Trials</span>
              <span class="text-xs font-mono font-normal text-slate-400">(${formatDateRange(w.start, w.end)})</span>
            </h3>
            <span class="text-[11px] font-mono text-amber-300">${w.trials.length} Active Objectives</span>
          </div>
          <div class="space-y-2.5">${trialsHtml}</div>
        </div>

        <div class="xl:col-span-5 space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-white flex items-center gap-2">
              <span>🗺️</span>
              <span>Map Conditions in Week ${w.week}</span>
            </h3>
            <span class="text-[11px] font-mono text-slate-400">${w.hasTelemetry ? `${w.eventCount} events (vs. S6 baseline)` : 'No logs'}</span>
          </div>
          ${conditionsPanelHtml}
        </div>
      </div>
    `;
  }

  function renderMatrix(model) {
    const el = document.getElementById('trialsMatrixContainer');
    if (!el) return;

    if (!model.coveredWeeks.length) {
      el.innerHTML = '<div class="text-sm text-slate-400">No overlapping map condition logs found for Season 6.</div>';
      return;
    }

    const weekHeaders = model.coveredWeeks.map((w) => `
      <th class="py-2.5 px-3 text-right font-bold text-slate-200 whitespace-nowrap cursor-pointer hover:text-amber-300" onclick="TrialsCorrelationUI.selectWeek(${w.week})">
        <div>S6W${w.week} ${w.state === 'active' ? '<span class="text-emerald-400">●</span>' : ''}</div>
        <div class="text-[10px] font-mono font-normal text-slate-400">${w.eventCount} ev</div>
      </th>
    `).join('');

    const rowsHtml = model.matrixRows.map((row) => {
      const icon = getConditionIcon(row.condition);
      const cellsHtml = row.cells.map((cell) => {
        let bg = 'bg-slate-900/40';
        let txt = 'text-slate-300';
        if (cell.deltaPp >= 3) {
          bg = 'bg-emerald-500/20 border-emerald-500/30';
          txt = 'text-emerald-300 font-bold';
        } else if (cell.deltaPp >= 1) {
          bg = 'bg-emerald-500/10';
          txt = 'text-emerald-300';
        } else if (cell.deltaPp <= -3) {
          bg = 'bg-rose-500/20 border-rose-500/30';
          txt = 'text-rose-300 font-bold';
        } else if (cell.deltaPp <= -1) {
          bg = 'bg-rose-500/10';
          txt = 'text-rose-300';
        }

        return `
          <td class="py-2 px-3 text-right font-mono text-xs whitespace-nowrap ${bg}" title="Percentage points vs. baseline (${row.basePct.toFixed(1)}%)">
            <div class="${txt}">${cell.deltaPp >= 0 ? '+' : ''}${cell.deltaPp.toFixed(1)}pp</div>
            <div class="text-[10px] text-slate-400">${cell.count} (${cell.pct.toFixed(1)}%)</div>
          </td>
        `;
      }).join('');

      return `
        <tr class="hover:bg-slate-800/40 transition">
          <td class="py-2 px-3 whitespace-nowrap">
            <button onclick="navigateToDeepDive('${escapeHtml(row.condition)}')" class="flex items-center gap-2 text-left hover:text-amber-400 transition">
              ${icon ? `<img src="${icon}" alt="" class="w-4 h-4 rounded object-contain">` : ''}
              <span class="font-semibold text-white text-xs">${escapeHtml(row.condition)}</span>
            </button>
          </td>
          <td class="py-2 px-3 text-right font-mono text-xs text-slate-400 whitespace-nowrap">
            ${row.basePct.toFixed(1)}% <span class="text-[10px] text-slate-500">(${row.baseCount})</span>
          </td>
          ${cellsHtml}
          <td class="py-2 px-3 text-right font-mono text-xs text-amber-300 whitespace-nowrap">
            S6W${row.peakWeek} <span class="text-[10px] text-slate-400">(${row.peakPct.toFixed(1)}%)</span>
          </td>
          <td class="py-2 px-3 text-right font-mono text-xs text-cyan-300 whitespace-nowrap">
            ${row.spreadPp.toFixed(1)}pp
          </td>
        </tr>
      `;
    }).join('');

    el.innerHTML = `
      <table class="w-full text-left text-xs border-collapse">
        <thead class="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
          <tr>
            <th class="py-2.5 px-3">Map Condition</th>
            <th class="py-2.5 px-3 text-right" title="Overall average share across all recorded rotations">Baseline</th>
            ${weekHeaders}
            <th class="py-2.5 px-3 text-right" title="Week with the highest share for this condition">Peak Week</th>
            <th class="py-2.5 px-3 text-right" title="Difference between highest and lowest weekly share in percentage points (pp)">Spread</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-800/70">
          ${rowsHtml}
        </tbody>
      </table>
    `;
  }

  function renderInsights(model) {
    const el = document.getElementById('trialsInsightsContainer');
    if (!el) return;

    const cards = model.topSpikes.map((spike) => {
      const icon = getConditionIcon(spike.condition);
      const trialList = (spike.trials || []).slice(0, 3).map((t) => t.name).join(', ');
      return `
        <div class="bg-slate-950/70 border border-slate-800/90 rounded-xl p-3.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              ${icon ? `<img src="${icon}" alt="" class="w-5 h-5 rounded object-contain shrink-0">` : ''}
              <span class="text-xs font-bold text-white truncate">${escapeHtml(spike.condition)}</span>
            </div>
            <span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-mono font-bold shrink-0">
              S6W${spike.week} +${spike.deltaPp.toFixed(1)}pp
            </span>
          </div>
          <div class="mt-2 text-[11px] text-slate-300 font-mono">
            ${spike.count} events (${spike.pct.toFixed(1)}% of W${spike.week} vs ${spike.basePct.toFixed(1)}% baseline)
          </div>
          <div class="mt-1.5 text-[11px] text-slate-400 line-clamp-2">
            Active trials: <span class="text-slate-300">${escapeHtml(trialList)}</span>
          </div>
        </div>
      `;
    }).join('');

    el.innerHTML = cards;
  }

  function updateSyncStatus() {
    const el = document.getElementById('trialsSyncStatus');
    if (el) el.textContent = syncStatusText;
  }

  function render(allEvents) {
    if (Array.isArray(allEvents)) {
      lastAllEvents = allEvents;
    }
    const eventsToUse = lastAllEvents.length ? lastAllEvents : (global.rawEvents || []);
    const model = buildCorrelationModel(s6Weeks, eventsToUse);

    renderKpis(model);
    renderWeekSelector(model);
    renderWeekDetail(model);
    renderMatrix(model);
    renderInsights(model);
    updateSyncStatus();
  }

  function selectWeek(weekNum) {
    selectedWeekNum = Number(weekNum) || 8;
    render();
  }

  global.TrialsCorrelation = {
    buildCorrelationModel,
    findTrialSynergies,
    parseEventUtcMs
  };

  global.TrialsCorrelationUI = {
    render,
    selectWeek
  };
})(typeof window !== 'undefined' ? window : globalThis);
