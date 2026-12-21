/* Meridian world pack: Avarenth (The Dornish Isles).
   Everything here is data about THIS world. The engine in app.js reads it and never names a house, town or district itself. */
(function (g) {
  'use strict';
  g.MERIDIAN_PACK = {
    id: 'avarenth',
    name: 'Avarenth',
    ECON_LORD: { 'golden coast': 'caspian', 'emberwood': 'ignis', 'greywall holds': 'anvilborn', 'crownlands': 'dorn', 'wildreach': 'marloo', 'strait march': 'vornak' },
    ECON_SPECIAL: { dorn: [['The crown mint (Silverton and Kingsdelve silver)', 8000], ['Loreaon’s market tolls and the Crownmere pearls', 11000]], caspian: [['Crisfey port fees', 5000]], vornak: [['The Straitwatch toll', 6000]], ignis: [['Dragonsneck port and the timber monopoly', 6000]], anvilborn: [['Dornish Steel', 9000]], marloo: [['The Marloo river port', 3000]] },
    HOUSE_SEAT: { dorn: 'Loreaon', caspian: 'Crisfey', ignis: 'Dragonsneck', anvilborn: 'Stonehelm', marloo: 'Marloo', vornak: 'Straitwatch' },
    FACTION_SEAT: { dorn: 'Loreaon', marloo: 'Marloo', ignis: 'Dragonsneck', anvilborn: 'Stonehelm', caspian: 'Crisfey', ashvane: 'Dragonsneck', vornak: 'Straitwatch',
    orock: 'Goliath', cult: ['Silken', 'Briarholt', 'Hermitsbay'], scales: 'Loreaon', hand: '*', wolves: ['Wreckholm', 'Shieldrock'], church: 'Loreaon', empire: 'Crisfey', coralyn: ['Coralyn', 'Hermitsbay'], thorn: 'Straitwatch' },
    LIFE_CANON: {
    dorn: { h: ['King Rook Dorn II', 'Human', 58], e: ['Prince Desmond Dorn', 'Human', 31] },
    marloo: { h: ['Edmund Marloo', 'Human', 54], e: ['Corwin Marloo', 'Human', 24] },
    caspian: { h: ['Lord Harold Caspian', 'Human', 63] },
    ignis: { h: ['Lord Vaerath Ignis XI', 'Dragonborn', 52] },
    anvilborn: { h: ['Lord Wulf Anvilborn', 'Dwarf', 190] },
    vornak: { h: ['Grosh Vor’nak', 'Orc', 46] },
    ashvane: { h: ['Tazmira Ashvane', 'Dragonborn', 44] },
    orock: { h: ['Kavak Stonehand', 'Goliath', 38] }
  },
    LIFE_LORE: { ignis: { n: 'Vaerath the Savior', ruled: 400, died: 300 } },
    LIFE_KINNAMES: { ignis: 1 },
    LIFE_FEEL: { anvilborn: [0.62, 0.78], ignis: [0.65, 0.8], vornak: [0.5, 0.62], orock: [0.5, 0.62], dorn: [0.65, 0.68], marloo: [0.77, 0.82] },
    QUEST_TOWNS: { central: ['Dragonsneck', 'Timberfall'], north: ['Stonehelm', 'Anvilborn'], capital: ['Loreaon', 'Kingswatch', 'Queenswatch'], south: ['Caspian', 'Crisfey', 'Akorsrest'], mournfells: ['Straitwatch'], west: ['Marloo', 'Hermitsbay'], sea: ['Coralyn', 'Wreckholm'] },
    REGION_LABEL: { west: 'The Wildreach', mournfells: 'The Mournfells', north: 'The Greywall Holds', central: 'The Emberwood', capital: 'The Crownlands', south: 'The Golden Coast', sea: 'At sea' },
    EV_DISTRICTS: ['Golden Coast', 'Greywall Holds', 'Emberwood', 'Crownlands', 'Wildreach', 'Strait March'],
    CAL_HOLIDAYS: [{ doy: 0, name: 'Crowning Day' }, { m: 1, d: 1, name: 'Firstlight' }, { m: 2, d: 14, name: 'Sowing Day' }, { m: 4, d: 1, name: 'Conqueror\'s Day' },
    { m: 5, d: 14, name: 'Landfather\'s Day' }, { m: 7, d: 28, name: 'Harvest Home' }, { m: 12, d: 14, name: 'The Long Night' }, { m: 13, d: 1, to: 28, name: 'Fools\' Pale' }],
    CONTRABAND_BASE: [['Giant spider eggs', 40], ['Unmarked Dornish steel longsword', 35], ['Unmarked Dornish steel shortsword', 25], ['Unmarked Dornish steel dagger', 5], ['Unmarked Dornish steel chain shirt', 120], ['Forged hallmark punch', 40], ['Forged royal licence', 150], ['Forged merchant’s papers', 40], ['Basic poison (vial)', 150], ['Serpent venom', 300]]
  };
})(window);
