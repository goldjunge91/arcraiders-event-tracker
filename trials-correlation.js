(function (global) {
  'use strict';

  // Season 6 weekly trials snapshot from MetaForge (auto-updated weekly via GitHub Actions)
  const EMBEDDED_S6_TRIALS = [{"week":1,"start":1791460800,"end":1791885600,"state":"past","trials":[{"id":"4DEgq8yC","name":"Damage ARC enemies using a Stiletto","type":"Damage","multiplier":1.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-enemies-using-stiletto.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-enemies-using-a-stiletto"},{"id":"DJyEiet8","name":"Damage flying ARC enemies using Light Impact Grenades","type":"Damage","multiplier":2,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-flying-arc-enemies-using-light-impact-grenades.webp","guide_link":"https://metaforge.app/arc-raiders/damage-flying-arc-enemies-using-light-impact-grenades"},{"id":"1kTaGoiq","name":"Open Containers","type":"Interact","multiplier":75,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-on-pendola-pass"},{"id":"yy1VzhpI","name":"Destroy Skulkers","type":"KillEnemy","multiplier":500,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-skulkers-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/destroy-skulkers"},{"id":"MgCfPn5P","name":"Search frozen Raider Caches","type":"Interact","multiplier":800,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-frozen-raider-caches-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/search-frozen-raider-caches-on-pendola-pass"}]},{"week":2,"start":1791892800,"end":1792490400,"state":"past","trials":[{"id":"4uLNuDa6","name":"Open Containers in the Commissary Supermarket","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-commissary-supermarket-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-the-commissary-supermarket"},{"id":"hmll6eiA","name":"Harvest plants","type":"Interact","multiplier":250,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/harvest-plants.webp","guide_link":"https://metaforge.app/arc-raiders/harvest-plants"},{"id":"L94qofvT","name":"Damage Bullies","type":"Damage","multiplier":1.3,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-bullies-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/damage-bullies"},{"id":"qQNH5uzy","name":"Deal Damage using Skulker Targeter","type":"Damage","multiplier":5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-skulker-targeter.webp","guide_link":"https://metaforge.app/arc-raiders/deal-damage-using-skulker-targeter"},{"id":"hSJJh0x7","name":"Damage ARC using a Bantam","type":"Damage","multiplier":2,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-using-a-bantam.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-a-bantam"}]},{"week":3,"start":1792497600,"end":1793095200,"state":"past","trials":[{"id":"6QjLnaya","name":"Destroy Ticks, Pops and Fireballs using a Stiletto","type":"KillEnemy","multiplier":200,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-ticks-pops-and-fireballs-using-a-stiletto.webp","guide_link":"https://metaforge.app/arc-raiders/destroy-ticks-pops-and-fireballs-using-a-stiletto"},{"id":"jyPCh3FB","name":"Search kitchen cabinets","type":"Interact","multiplier":250,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-kitchen-cabinets.webp","guide_link":"https://metaforge.app/arc-raiders/search-kitchen-cabinets"},{"id":"EEuzcXDB","name":"Damage ARC enemies using a Rascal","type":"Damage","multiplier":0.7,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-enemies-using-a-rascal.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-rascal"},{"id":"LAb3SC5I","name":"Deal damage using a Bully Fragmenter","type":"Damage","multiplier":2,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-a-bully-fragmenter.webp","guide_link":"https://metaforge.app/arc-raiders/deal-damage-using-a-bully-fragmenter"},{"id":"vMPfVNs9","name":"Open Containers in Old Town","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-old-town-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-old-town-on-pendola-pass"}]},{"week":4,"start":1793102400,"end":1793700000,"state":"past","trials":[{"id":"UDJHPID4","name":"Damage ARC using a Blaze Grenade","type":"Damage","multiplier":1.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-using-a-blaze-grenade.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-blaze-grenade"},{"id":"7y19Xd3l","name":"Search Backpacks","type":"Interact","multiplier":1000,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-backpacks.webp","guide_link":"https://metaforge.app/arc-raiders/search-backpacks"},{"id":"uOZS5a8Z","name":"Damage flying ARC enemies using Medium Ammo Weapons","type":"Damage","multiplier":1.3,"milestones":[1000,2000,3000],"map_names":[],"image_url":"","guide_link":null},{"id":"d9bPJuXx","name":"Search Husks","type":"Interact","multiplier":400,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-husks-on-pendola-pass-v2.webp","guide_link":"https://metaforge.app/arc-raiders/search-husks-on-pendola-pass"},{"id":"0pZHkXCl","name":"Damage ARC enemies using a Deadline","type":"Damage","multiplier":0.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-enemies-using-a-deadline.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-enemies-using-the-deadline"}]},{"week":5,"start":1793707200,"end":1794304800,"state":"past","trials":[{"id":"7Ncabehg","name":"Damage ARC Turbines","type":"Damage","multiplier":1.2,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-turbines.webp","guide_link":"https://metaforge.app/arc-raiders/damage-turbines"},{"id":"ZA2WpmAp","name":"Search ARC Couriers","type":"Interact","multiplier":500,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-arc-couriers-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/search-arc-couriers-on-pendola-pass"},{"id":"XUirqWfM","name":"Damage Comets","type":"Damage","multiplier":4,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-comets.webp","guide_link":"https://metaforge.app/arc-raiders/damage-comets"},{"id":"yRQlDh12","name":"Damage Queens or Matriarchs","type":"Damage","multiplier":0.7,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-queens-or-matriarchs.webp","guide_link":"https://metaforge.app/arc-raiders/damage-queens-or-matriarchs"},{"id":"Vu6JglJo","name":"Search Husks","type":"Interact","multiplier":400,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-husks.webp","guide_link":"https://metaforge.app/arc-raiders/search-husks"}]},{"week":6,"start":1794312000,"end":1794909600,"state":"past","trials":[{"id":"rVs4qaTl","name":"Damage ARC enemies using the Hullcracker","type":"Damage","multiplier":0.8,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-enemies-using-the-hullcracker.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-the-hullcracke"},{"id":"kc2Mpn7b","name":"Damage ARC enemies","type":"Damage","multiplier":0.7,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-enemies.webp","guide_link":"https://metaforge.app/arc-raiders/damage-any-arc-enemies"},{"id":"lOY9CTe2","name":"Open Containers","type":"Interact","multiplier":75,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-within-the-spaceport-walls"},{"id":"ItNsQTLl","name":"Search destroyed ARC","type":"Interact","multiplier":120,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-destroyed-arc.webp","guide_link":"https://metaforge.app/arc-raiders/loot-arc-enemies"},{"id":"lvOuGi5s","name":"Deal melee damage to ARC enemies","type":"Damage","multiplier":7.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/dealmeleedamagetoarcenemies2.webp","guide_link":"https://metaforge.app/arc-raiders/deal-melee-damage-to-arc-enemies"}]},{"week":7,"start":1794916800,"end":1795514400,"state":"past","trials":[{"id":"2c0ak8O2","name":"Open containers in Cielo Sereno Observatory","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-cielo-sereno-observatory-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-cielo-sereno-observatory"},{"id":"I5r7exx6","name":"Loot Weapon Crates","type":"Interact","multiplier":1000,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https:////static.metaforge.app/arc-raiders/weekly-trials/lootweaponcrates.webp","guide_link":"https://metaforge.app/arc-raiders/loot-weapon-crates"},{"id":"zXHVjlhl","name":"Destroy ARC thrusters","type":"DestroyConstructablePart","multiplier":200,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-arc-thrusters.webp","guide_link":"https://metaforge.app/arc-raiders/destroy-arc-thrusters"},{"id":"T2wZ6r0i","name":"Destroy ground ARC","type":"KillEnemy","multiplier":250,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-ground-arc.webp","guide_link":"https://metaforge.app/arc-raiders/destroy-ground-arc"},{"id":"aRD3FQIT","name":"Deal Damage using Heavy Ammo weapons","type":"Damage","multiplier":1,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-heavy-ammo-weapons.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-heavy-ammo-weapons"}]},{"week":8,"start":1795521600,"end":1796119200,"state":"past","trials":[{"id":"uuvThBYK","name":"Destroy Leaper legs","type":"DestroyConstructablePart","multiplier":500,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-leaper-legs.webp","guide_link":"https://metaforge.app/arc-raiders/destroy-leaper-legs"},{"id":"XCtdUK33","name":"Deal damage using Shotguns","type":"Damage","multiplier":1,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-shotguns.webp","guide_link":"https://metaforge.app/arc-raiders/deal-damage-using-shotguns"},{"id":"qLuwio4N","name":"Damage Leapers","type":"Damage","multiplier":1.6,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-leapers.webp","guide_link":"https://metaforge.app/arc-raiders/damage-leapers"},{"id":"hmll6eiA","name":"Harvest plants","type":"Interact","multiplier":250,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/harvest-plants.webp","guide_link":"https://metaforge.app/arc-raiders/harvest-plants"},{"id":"P98bMGGa","name":"Open containers in Railyard","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-railyard-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-railyard"}]},{"week":9,"start":1796126400,"end":1796724000,"state":"past","trials":[{"id":"IAaqUH7w","name":"Search Lockers","type":"Interact","multiplier":160,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/weekly-trials/searchlockers2.webp","guide_link":"https://metaforge.app/arc-raiders/search-lockers"},{"id":"8W5ljZZA","name":"Destroy Flying ARC","type":"KillEnemy","multiplier":250,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-flying-arc.webp","guide_link":"https://metaforge.app/arc-raiders/destroy-flying-arc-how-to-get-the-best-score-in-arc-raiders-trials"},{"id":"MFz5Ygqb","name":"Open containers in Almatera Station","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["Pendola Pass"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-almatera-station-on-pendola-pass.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-almatera-station"},{"id":"Mi9lP1EU","name":"Deal damage using single Bully Fragmenter","type":"MaxDamage","multiplier":10,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-single-bully-fragmenter.webp","guide_link":"https://metaforge.app/arc-raiders/deal-damage-using-single-bully-fragmenter"},{"id":"TPul6E4j","name":"Deal Damage using Kettle","type":"Damage","multiplier":1.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-using-kettle.webp","guide_link":"https://metaforge.app/arc-raiders/deal-damage-using-kettle"}]},{"week":10,"start":1796731200,"end":1797328800,"state":"past","trials":[{"id":"NfghKy05","name":"Open containers in Riven Tides","type":"Interact","multiplier":50,"milestones":[1000,2000,3000],"map_names":["Riven Tides"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-riven-tides-on-riven-tides.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-riven-tides"},{"id":"ck8JRoDe","name":"Search Snowpiles","type":"Interact","multiplier":500,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-snowpiles.webp","guide_link":"https://metaforge.app/arc-raiders/search-snowpiles"},{"id":"9P6pNxCl","name":"Damage Fireballs, Fireflies or Vaporizers","type":"Damage","multiplier":1.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-fireballs-fireflies-or-vaporizers.webp","guide_link":"https://metaforge.app/arc-raiders/damage-fireballs-fireflies-or-vaporizers"},{"id":"SL1sm2xy","name":"Deal damage to ARC while riding a Wasp","type":"DamageWhileStandingOnArc","multiplier":3,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-to-arc-while-riding-a-wasp.webp","guide_link":"https://metaforge.app/arc-raiders/deal-damage-to-arc-while-riding-a-wasp"},{"id":"TJR6raWT","name":"Throw snowballs at ARC","type":"DamageInstance","multiplier":100,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/throw-snowballs-at-arc.webp","guide_link":"https://metaforge.app/arc-raiders/throw-snowballs-at-arc"}]},{"week":11,"start":1797336000,"end":1797933600,"state":"past","trials":[{"id":"Kuj7NPjS","name":"Search Candleberry Bushes","type":"Interact","multiplier":500,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-candleberry-bushes.webp","guide_link":"https://metaforge.app/arc-raiders/search-candleberry-bushes"},{"id":"dhYdMJ84","name":"Damage ARC using Hairpin","type":"Damage","multiplier":5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-using-hairpin.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-hairpin"},{"id":"fkkcYRKp","name":"Open Containers within the Spaceport walls","type":"Interact","multiplier":75,"milestones":[1000,2000,3000],"map_names":["Spaceport"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-within-the-spaceport-walls.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-within-the-spaceport-walls"},{"id":"wo2eJABN","name":"Deal Damage to ARC while riding a Bastion","type":"DamageWhileStandingOnArc","multiplier":3,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-to-arc-while-riding-a-bastion.webp","guide_link":"https://metaforge.app/arc-raiders/deal-damage-to-arc-while-riding-a-bastion"},{"id":"TqYUVLnL","name":"Throw Snowballs at Bullies","type":"DamageInstance","multiplier":200,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/throw-snowballs-at-bullies.webp","guide_link":"https://metaforge.app/arc-raiders/throw-snowballs-at-bullies"}]},{"week":12,"start":1797940800,"end":1798538400,"state":"active","trials":[{"id":"S94Jmt9I","name":"Damage ARC using Anvil","type":"Damage","multiplier":3,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-using-anvil.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-anvil"},{"id":"6WoJFbh2","name":"Loot ARC enemies","type":"Interact","multiplier":120,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/loot_arc.webp","guide_link":"https://metaforge.app/arc-raiders/loot-arc-enemies"},{"id":"wDPbSJsW","name":"Damage ARC while riding a flying ARC","type":"DamageWhileStandingOnArc","multiplier":2,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-while-riding-a-flying-arc.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-while-riding-a-flying-arc"},{"id":"k1o9Nl2c","name":"Throw Snowballs at Flying ARC","type":"DamageInstance","multiplier":200,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/throw-snowballs-at-flying-arc.webp","guide_link":"https://metaforge.app/arc-raiders/throw-snowballs-at-flying-arc"},{"id":"5G6NEd6J","name":"Open containers in the Hospital","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["Buried City"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-the-hospital.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-the-hospital"}]},{"week":13,"start":1798545600,"end":1799143200,"state":"upcoming","trials":[{"id":"nmOuFtaJ","name":"Throw snowballs at Leapers","type":"DamageInstance","multiplier":200,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/throw-snowballs-at-leapers.webp","guide_link":null},{"id":"lbBhYkuo","name":"Damage ARC using Wolfpack","type":"Damage","multiplier":0.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-using-wolfpack.webp","guide_link":null},{"id":"ck8JRoDe","name":"Search Snowpiles","type":"Interact","multiplier":500,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-snowpiles.webp","guide_link":"https://metaforge.app/arc-raiders/search-snowpiles"},{"id":"dnNHEfij","name":"Deal Damage to ARC while riding a Rocketeer","type":"DamageWhileStandingOnArc","multiplier":3,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/deal-damage-to-arc-while-riding-a-rocketeer.webp","guide_link":null},{"id":"VLvd57Th","name":"Open containers in the Swamp","type":"Interact","multiplier":200,"milestones":[1000,2000,3000],"map_names":["The Dam"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-in-the-swamp.webp","guide_link":"https://metaforge.app/arc-raiders/open-containers-in-the-swamp"}]},{"week":14,"start":1799150400,"end":1799748000,"state":"upcoming","trials":[{"id":"bR7iQo8B","name":"Damage ARC using Heavy Ammo Weapons","type":"Damage","multiplier":1.5,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-using-heavy-ammo-weapons.webp","guide_link":"https://metaforge.app/arc-raiders/damage-arc-using-heavy-ammo-weapons"},{"id":"Kuj7NPjS","name":"Search Candleberry Bushes","type":"Interact","multiplier":500,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/search-candleberry-bushes.webp","guide_link":"https://metaforge.app/arc-raiders/search-candleberry-bushes"},{"id":"RXjsoZ5Z","name":"Destroy ARC thrusters","type":"DestroyConstructablePart","multiplier":200,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/destroy-arc-thrusters-v2.webp","guide_link":null},{"id":"eXBHSppl","name":"Damage ARC using Rascal","type":"Damage","multiplier":1,"milestones":[1000,2000,3000],"map_names":[],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/damage-arc-using-rascal-v2.webp","guide_link":null},{"id":"r47nbay7","name":"Open containers inside the traffic tunnels","type":"Interact","multiplier":100,"milestones":[1000,2000,3000],"map_names":["The Blue Gate"],"image_url":"https://static.metaforge.app/arc-raiders/weekly-trials/open-containers-inside-the-traffic-tunnels-on-the-blue-gate.webp","guide_link":null}]}];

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

      return {
        ...w,
        eventCount: wEvents.length,
        hasTelemetry: wEvents.length > 0,
        counts,
        conditionBreakdown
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
            You can still review Week ${w.week}'s 5 trials on the left.
          </p>
        </div>
      `;
    }

    el.innerHTML = `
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

  function renderLiveSchedule(model, events) {
    const el = document.getElementById('trialsLiveScheduleContainer');
    if (!el) return;

    const nowMs = Date.now();
    const horizonMs = nowMs + 12 * 3600 * 1000;
    const activeWeek = model.weekSummaries.find((w) => w.state === 'active') || model.coveredWeeks[model.coveredWeeks.length - 1];
    const activeMaps = new Set();
    if (activeWeek && Array.isArray(activeWeek.trials)) {
      for (const t of activeWeek.trials) {
        for (const m of (t.map_names || [])) activeMaps.add(m);
      }
    }

    const upcoming = (events || [])
      .map((e) => {
        const startMs = parseEventUtcMs(e);
        const durMin = Number(e.durationMinutes) || 60;
        const endMs = startMs + durMin * 60 * 1000;
        return { event: e, startMs, endMs };
      })
      .filter((x) => !Number.isNaN(x.startMs) && x.endMs > nowMs && x.startMs <= horizonMs)
      .sort((a, b) => a.startMs - b.startMs);

    if (!upcoming.length) {
      el.innerHTML = '<div class="col-span-full text-xs text-slate-400">No upcoming rotations found in the next 12 hours of recorded schedule data.</div>';
      return;
    }

    // Group by condition+map keeping the earliest active/next slot per condition+map
    const seen = new Set();
    const uniqueSlots = [];
    for (const item of upcoming) {
      const key = `${item.event.condition}::${item.event.map}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueSlots.push(item);
      }
      if (uniqueSlots.length >= 12) break;
    }

    el.innerHTML = uniqueSlots.map(({ event: e, startMs, endMs }) => {
      const icon = getConditionIcon(e.condition);
      const isLive = nowMs >= startMs && nowMs < endMs;
      const diffMin = Math.max(0, Math.round((isLive ? endMs - nowMs : startMs - nowMs) / 60000));
      const h = Math.floor(diffMin / 60);
      const m = diffMin % 60;
      const timeLabel = isLive
        ? `Live · ${h ? `${h}h ` : ''}${m}m left`
        : `in ${h ? `${h}h ` : ''}${m}m`;
      const badgeCls = isLive
        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
        : 'bg-sky-500/15 text-sky-300 border-sky-500/30';
      const isTrialMap = activeMaps.has(e.map);
      const localStart = new Date(startMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      return `
        <div class="bg-slate-950/70 border ${isTrialMap ? 'border-amber-500/40' : 'border-slate-800/90'} rounded-xl p-3.5">
          <div class="flex items-center justify-between gap-2">
            <button onclick="navigateToDeepDive('${escapeHtml(e.condition)}')" class="flex items-center gap-2 min-w-0 text-left hover:text-amber-400 transition">
              ${icon ? `<img src="${icon}" alt="" class="w-5 h-5 rounded object-contain shrink-0">` : ''}
              <span class="text-xs font-bold text-white truncate">${escapeHtml(e.condition)}</span>
            </button>
            <span class="px-2 py-0.5 rounded border text-[10px] font-mono font-bold shrink-0 ${badgeCls}">
              ${timeLabel}
            </span>
          </div>
          <div class="mt-2 flex items-center justify-between text-[11px]">
            <span class="${isTrialMap ? 'text-amber-300 font-semibold' : 'text-slate-300'}">${escapeHtml(e.map)}${isTrialMap ? ' · Active Trial Map' : ''}</span>
            <span class="font-mono text-slate-400">${localStart}</span>
          </div>
        </div>
      `;
    }).join('');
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
    renderLiveSchedule(model, eventsToUse);
    renderMatrix(model);
    updateSyncStatus();
  }

  function selectWeek(weekNum) {
    selectedWeekNum = Number(weekNum) || 8;
    render();
  }

  global.TrialsCorrelation = {
    buildCorrelationModel,
    parseEventUtcMs
  };

  global.TrialsCorrelationUI = {
    render,
    selectWeek
  };
})(typeof window !== 'undefined' ? window : globalThis);
