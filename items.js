/* Avarenth item catalog for shops. One line per item: name | kind | price in gp | smallest place that sells it | tags.
   Place sizes: 0 hamlet, 1 village, 2 town, 3 city, 4 capital.
   Kinds: sw simple weapon, mw martial weapon, rw ranged weapon, am ammo, la/ma/ha light/medium/heavy armor, sh shield,
   g gear, c clothing, f food and drink, s service, t artisan's tools, k kit, gm game, i instrument, p potion or alchemy,
   fo spellcasting focus, rg spell reagent, h holy, m mount or animal, tk tack, v vehicle, b boat, x contraband, z oddity.
   Tags: metal, mining, nautical, survival, farm, luxury, holy, river, sea, shady, lodging, magic. */
(function () {
  var RAW = [
    // Simple weapons
    'Club|sw|0.1|0|farm', 'Dagger|sw|2|0|metal', 'Greatclub|sw|0.2|0|', 'Handaxe|sw|5|0|metal,survival', 'Javelin|sw|0.5|0|',
    'Light hammer|sw|2|0|metal,mining', 'Mace|sw|5|1|metal', 'Quarterstaff|sw|0.2|0|survival', 'Sickle|sw|1|0|metal,farm', 'Spear|sw|1|0|metal',
    'Light crossbow|rw|25|1|', 'Dart|rw|0.05|0|', 'Shortbow|rw|25|0|survival', 'Sling|rw|0.1|0|farm',
    // Martial weapons
    'Battleaxe|mw|10|1|metal', 'Flail|mw|10|1|metal', 'Glaive|mw|20|2|metal', 'Greataxe|mw|30|2|metal', 'Greatsword|mw|50|2|metal',
    'Halberd|mw|20|2|metal', 'Lance|mw|10|2|metal', 'Longsword|mw|15|1|metal', 'Maul|mw|10|1|metal', 'Morningstar|mw|15|1|metal',
    'Pike|mw|5|2|metal', 'Rapier|mw|25|2|metal,luxury', 'Scimitar|mw|25|2|metal', 'Shortsword|mw|10|1|metal', 'Trident|mw|5|1|metal,nautical',
    'War pick|mw|5|1|metal,mining', 'Warhammer|mw|15|1|metal', 'Whip|mw|2|1|',
    'Blowgun|rw|10|2|shady', 'Hand crossbow|rw|75|3|luxury', 'Heavy crossbow|rw|50|2|', 'Longbow|rw|50|1|survival', 'Net|rw|1|0|nautical',
    // Ammunition
    'Arrows (20)|am|1|0|survival', 'Blowgun needles (50)|am|1|2|shady', 'Crossbow bolts (20)|am|1|1|', 'Sling bullets (20)|am|0.04|0|',
    // Armor
    'Padded armor|la|5|0|', 'Leather armor|la|10|0|', 'Studded leather armor|la|45|1|', 'Hide armor|ma|10|0|survival',
    'Chain shirt|ma|50|1|metal', 'Scale mail|ma|50|1|metal', 'Breastplate|ma|400|2|metal', 'Half plate|ma|750|3|metal',
    'Ring mail|ha|30|1|metal', 'Chain mail|ha|75|1|metal', 'Splint armor|ha|200|3|metal', 'Plate armor|ha|1500|3|metal,luxury', 'Shield|sh|10|0|metal',
    // Adventuring gear
    'Abacus|g|2|1|', 'Backpack|g|2|0|survival', 'Ball bearings (1,000)|g|1|1|metal', 'Barrel|g|2|0|farm,nautical', 'Basket|g|0.4|0|farm',
    'Bedroll|g|1|0|survival', 'Bell|g|1|0|metal', 'Blanket|g|0.5|0|survival', 'Block and tackle|g|1|1|mining,nautical', 'Book|g|25|2|luxury',
    'Glass bottle|g|2|1|', 'Bucket|g|0.05|0|farm,mining', 'Caltrops (20)|g|1|1|metal', 'Candle|g|0.01|0|mining', 'Map or scroll case|g|1|1|',
    'Chain (10 feet)|g|5|1|metal,mining', 'Chalk|g|0.01|0|mining', 'Chest|g|5|0|', 'Climber\'s kit|g|25|1|survival,mining', 'Crowbar|g|2|0|metal,mining',
    'Fishing tackle|g|1|0|survival,nautical', 'Flask or tankard|g|0.02|0|', 'Grappling hook|g|2|1|metal,nautical', 'Hammer|g|1|0|metal,mining',
    'Sledgehammer|g|2|0|metal,mining', 'Healer\'s kit|g|5|0|survival', 'Hourglass|g|25|2|luxury', 'Hunting trap|g|5|0|survival,metal,farm',
    'Ink (1 ounce bottle)|g|10|1|', 'Ink pen|g|0.02|1|', 'Jug or pitcher|g|0.02|0|', 'Ladder (10 feet)|g|0.1|0|farm', 'Lamp|g|0.5|0|mining',
    'Bullseye lantern|g|10|1|mining', 'Hooded lantern|g|5|0|mining', 'Lock|g|10|1|metal', 'Magnifying glass|g|100|3|luxury', 'Manacles|g|2|1|metal',
    'Mess kit|g|0.2|0|survival', 'Steel mirror|g|5|1|luxury', 'Oil (flask)|g|0.1|0|mining', 'Paper (one sheet)|g|0.2|1|', 'Parchment (one sheet)|g|0.1|0|',
    'Perfume (vial)|g|5|2|luxury', 'Miner\'s pick|g|2|0|metal,mining', 'Piton|g|0.05|0|metal,mining', 'Pole (10 feet)|g|0.05|0|', 'Iron pot|g|2|0|metal',
    'Pouch|g|0.5|0|', 'Quiver|g|1|0|survival', 'Portable ram|g|4|1|', 'Hempen rope (50 feet)|g|1|0|mining,nautical,survival', 'Silk rope (50 feet)|g|10|2|luxury,nautical',
    'Sack|g|0.01|0|farm,mining', 'Merchant\'s scale|g|5|1|', 'Sealing wax|g|0.5|1|', 'Shovel|g|2|0|metal,mining,farm', 'Signal whistle|g|0.05|0|nautical',
    'Signet ring|g|5|2|luxury', 'Soap|g|0.02|0|', 'Spellbook (blank)|fo|50|2|magic', 'Iron spikes (10)|g|1|0|metal,mining', 'Spyglass|g|1000|3|luxury,nautical',
    'Two-person tent|g|2|0|survival', 'Tinderbox|g|0.5|0|survival,mining', 'Torch|g|0.01|0|mining,survival', 'Vial|g|1|1|', 'Waterskin|g|0.2|0|survival', 'Whetstone|g|0.01|0|metal',
    // Clothing
    'Common clothes|c|0.5|0|', 'Traveler\'s clothes|c|2|0|survival', 'Costume|c|5|1|', 'Robes|c|1|0|holy', 'Fine clothes|c|15|2|luxury', 'Cold-weather clothes|c|5|0|survival,mining',
    // Spellcasting focuses and components
    'Component pouch|fo|25|2|magic', 'Arcane focus: crystal|fo|10|2|magic', 'Arcane focus: orb|fo|20|2|magic', 'Arcane focus: rod|fo|10|2|magic',
    'Arcane focus: staff|fo|5|2|magic', 'Arcane focus: wand|fo|10|2|magic', 'Druidic focus: sprig of mistletoe|fo|1|1|magic', 'Druidic focus: yew wand|fo|10|1|magic',
    // Spell reagents. Common ones are on shop shelves; the rare ones are tagged "rare" and kept back for good customers.
    'Spellsalt|rg|5|1|magic', 'Brimstone Bloom|rg|8|1|magic,survival', 'Ghostcap Mushroom|rg|12|1|magic,survival', 'Grave Lotus Petal|rg|20|2|magic', 'Glowfly Gland|rg|15|1|magic',
    'Rift-Moth Wing|rg|40|2|magic', 'Siren Pearl|rg|60|2|magic', 'Mirrorglass Dust|rg|30|2|magic', 'Ironbark Sap|rg|80|3|magic,luxury',
    'Fallen Star Core|rg|1500|3|magic,rare', 'Thread of Spun Dream|rg|1200|3|magic,rare', 'Chimera\'s Heart|rg|900|3|magic,rare', 'Wyrm-Scale Flake|rg|1000|3|magic,rare',
    'Bottled Thunderhead|rg|1100|3|magic,rare', 'Blood-Amber|rg|800|3|magic,rare', 'Kraken Ink-Sac|rg|900|3|magic,rare', 'Banshee\'s Veil|rg|1000|3|magic,rare', 'Basilisk Eye|rg|850|3|magic,rare',
    // Holy
    'Holy symbol: amulet|h|5|0|holy', 'Holy symbol: emblem|h|5|0|holy', 'Holy symbol: reliquary|h|5|1|holy', 'Holy water (flask)|h|25|1|holy', 'Prayer beads|h|1|0|holy',
    // Alchemy and potions
    'Acid (vial)|p|25|2|', 'Alchemist\'s fire (flask)|p|50|2|', 'Antitoxin (vial)|p|50|1|survival', 'Potion of healing|p|50|1|',
    'Potion of greater healing|p|150|2|magic', 'Potion of superior healing|p|450|3|magic', 'Potion of supreme healing|p|1350|4|magic',
    'Potion of climbing|p|75|2|magic', 'Potion of water breathing|p|180|3|magic,nautical', 'Potion of animal friendship|p|100|2|magic',
    'Potion of resistance|p|300|3|magic', 'Potion of heroism|p|180|3|magic', 'Potion of fire breath|p|150|3|magic', 'Potion of growth|p|270|3|magic',
    'Potion of mind reading|p|300|4|magic', 'Potion of invisibility|p|2500|4|magic',
    // Artisan's tools
    'Alchemist\'s supplies|t|50|2|', 'Brewer\'s supplies|t|20|1|farm', 'Calligrapher\'s supplies|t|10|2|', 'Carpenter\'s tools|t|8|0|',
    'Cartographer\'s tools|t|15|2|nautical', 'Cobbler\'s tools|t|5|0|', 'Cook\'s utensils|t|1|0|', 'Glassblower\'s tools|t|30|2|',
    'Jeweler\'s tools|t|25|2|luxury,mining', 'Leatherworker\'s tools|t|5|0|', 'Mason\'s tools|t|10|0|mining', 'Painter\'s supplies|t|10|2|',
    'Potter\'s tools|t|10|0|', 'Smith\'s tools|t|20|0|metal,mining', 'Tinker\'s tools|t|50|2|', 'Weaver\'s tools|t|1|0|farm', 'Woodcarver\'s tools|t|1|0|',
    // Kits and games
    'Disguise kit|k|25|2|', 'Herbalism kit|k|5|0|survival', 'Navigator\'s tools|k|25|1|nautical', 'Thieves\' tools|k|25|3|shady',
    'Dice set|gm|0.1|0|', 'Playing card set|gm|0.5|0|', 'Dragonchess set|gm|1|2|luxury',
    // Instruments
    'Bagpipes|i|30|2|luxury', 'Drum|i|6|0|', 'Dulcimer|i|25|2|luxury', 'Flute|i|2|0|', 'Lute|i|35|1|', 'Lyre|i|30|2|luxury',
    'Horn|i|3|0|', 'Pan flute|i|12|1|', 'Shawm|i|2|1|', 'Viol|i|30|2|luxury',
    // Contraband
    'Basic poison (vial)|x|100|1|shady', 'Poisoner\'s kit|x|50|1|shady', 'Forgery kit|x|15|1|shady', 'Assassin\'s blood (poison)|x|150|2|shady',
    'Dark Elf poison|x|200|3|shady', 'Serpent venom|x|200|2|shady', 'Torpor (poison)|x|600|3|shady', 'Midnight tears (poison)|x|1500|4|shady',
    // Mounts and animals
    'Donkey or mule|m|8|0|farm', 'Draft horse|m|50|0|farm', 'Riding horse|m|75|1|', 'Pony|m|30|0|farm', 'Mastiff|m|25|0|farm', 'Warhorse|m|400|3|',
    // Tack and vehicles
    'Bit and bridle|tk|2|0|', 'Feed (per day)|tk|0.05|0|farm', 'Riding saddle|tk|10|0|', 'Military saddle|tk|20|2|', 'Pack saddle|tk|5|0|farm',
    'Saddlebags|tk|4|0|', 'Stabling (per day)|s|0.5|0|lodging', 'Cart|v|15|0|farm', 'Wagon|v|35|0|farm', 'Sled|v|20|1|', 'Carriage|v|100|3|luxury', 'Chariot|v|250|4|luxury',
    // Boats
    'Rowboat|b|50|0|river,nautical', 'Fishing boat|b|400|1|river,nautical', 'River barge|b|800|1|river,nautical', 'Keelboat|b|2000|2|river,nautical', 'Cog|b|4500|2|sea,nautical',
    'Longship|b|7000|3|sea,nautical', 'Sailing ship|b|10000|3|sea,nautical', 'Galley|b|18000|4|sea,nautical', 'Warship|b|22000|4|sea,nautical',
    // Food, drink and lodging
    'Ale (mug)|f|0.04|0|', 'Ale (gallon)|f|0.2|0|farm', 'Bread (loaf)|f|0.02|0|farm', 'Cheese (hunk)|f|0.1|0|farm', 'Meat (chunk)|f|0.3|0|farm',
    'Common wine (pitcher)|f|0.2|0|', 'Fine wine (bottle)|f|10|2|luxury', 'Rations (1 day)|f|0.5|0|survival,ration,farm',
    // Ingredients: what the economy moves and prices. A cook turns them into rations.
    'Flour (sack)|f|0.2|0|ingredient,farm', 'Grain (sack)|f|0.15|0|ingredient,farm', 'Meat haunch|f|0.8|0|ingredient,farm', 'Fish (string of a dozen)|f|0.3|0|ingredient,fish',
    'Cheese wheel|f|0.6|0|ingredient,farm', 'Vegetables (basket)|f|0.1|0|ingredient,veg,farm', 'Salt (sack)|f|0.2|0|ingredient', 'Honey (jar)|f|0.5|1|ingredient,farm', 'Spices (pouch)|f|2|2|ingredient,luxury',
    // Rations come in four kinds and three classes: Normal for commoners and travellers, Deluxe for merchants and knights, Fine for nobles.
    'Rations, fish (1 day)|f|0.4|0|ration,fish', 'Rations, vegetarian (1 day)|f|0.4|0|ration,veg,farm', 'Rations, vegan (1 day)|f|0.35|0|ration,veg,vegan,farm',
    'Deluxe rations (1 day)|f|1|1|ration,deluxe', 'Deluxe rations, fish (1 day)|f|0.9|1|ration,deluxe,fish', 'Deluxe rations, vegetarian (1 day)|f|0.8|1|ration,deluxe,veg', 'Deluxe rations, vegan (1 day)|f|0.8|1|ration,deluxe,veg,vegan',
    'Fine rations (1 day)|f|3|3|ration,fine,luxury', 'Fine rations, fish (1 day)|f|2.7|3|ration,fine,fish,luxury', 'Fine rations, vegetarian (1 day)|f|2.4|3|ration,fine,veg,luxury', 'Fine rations, vegan (1 day)|f|2.4|3|ration,fine,veg,vegan,luxury',
    'Meal (squalid)|s|0.03|0|lodging', 'Meal (modest)|s|0.3|0|lodging', 'Meal (comfortable)|s|0.5|1|lodging', 'Meal (wealthy)|s|0.8|2|lodging,luxury',
    'Room for the night (squalid)|s|0.07|0|lodging', 'Room for the night (modest)|s|0.5|0|lodging', 'Room for the night (comfortable)|s|0.8|1|lodging', 'Room for the night (wealthy)|s|2|2|lodging,luxury',
    // Temple services
    'Healing (Cure Wounds)|s|10|0|holy', 'Lesser Restoration|s|40|1|holy', 'Remove Curse|s|90|2|holy', 'Greater Restoration|s|450|3|holy', 'Raise Dead|s|1250|4|holy',
    // Oddities: what a wandering merchant picks up on the road. Only wandering merchants carry these.
    'Fire newt egg|z|25|0|odd', 'Bottled whisper|z|5|0|odd', 'Jar of very angry bees|z|2|0|odd',
    'Map to a place that may not exist|z|10|0|odd', 'Seashell that hums at night|z|3|0|odd', 'Petrified troll toe|z|8|0|odd',
    'Spoon that is always cold|z|1|0|odd', 'Music box that plays backwards|z|15|0|odd', 'Mimic tooth|z|12|0|odd', 'Owlbear feather|z|6|0|odd',
    'Glass eye (it blinks)|z|20|0|odd', 'Lucky rabbit\'s foot (one toe missing)|z|2|0|odd', 'Ship in a bottle (the crew moves)|z|40|0|odd',
    'Dragon scale (probably)|z|50|0|odd', 'Candle that burns cold|z|3|0|odd',
    'Compass that points to the nearest cheese|z|7|0|odd', 'Folding ten-foot pole|z|15|0|odd',
    'Stuffed jackalope|z|9|0|odd', 'Bag of assorted teeth|z|2|0|odd',
    'Creepy doll (probably not cursed)|z|3|0|odd', 'Glowing mushroom|z|2|0|odd', 'Hat with a feather that changes color|z|12|0|odd',
    'Bone wind chime|z|3|0|odd', 'Gnomish pocket clock (runs sideways)|z|25|0|odd',
    'Frog that croaks at liars|z|30|0|odd', 'Self-stirring spoon|z|18|0|odd',
    'Unlabeled potion (who knows)|z|15|0|odd', 'Book of truly terrible poetry|z|1|0|odd', 'Monkey\'s paw (three fingers bent)|z|50|0|odd', 'Snow globe of a city that isn\'t there|z|8|0|odd', 'Coin of a fallen empire|z|5|0|odd',
    'Kobold firework|z|2|0|odd', 'Wyvern stinger (empty)|z|15|0|odd', 'Ball of string with no end|z|6|0|odd', 'Mummified hand (waves sometimes)|z|20|0|odd',
    'Jar of fog from a haunted moor|z|8|0|odd', 'Spider silk from the Silken Woods|z|12|0|odd', 'Troglodyte musk (do not open)|z|1|0|odd'
  ];

  // Weight in pounds, carried. Potions weigh half a pound; mounts, vehicles, boats and services aren't carried.
  var WEIGHT = {"Club": 2, "Dagger": 1, "Greatclub": 10, "Handaxe": 2, "Javelin": 2, "Light hammer": 2, "Mace": 4, "Quarterstaff": 4, "Sickle": 2, "Spear": 3, "Light crossbow": 5, "Dart": 0.25, "Shortbow": 2, "Sling": 0, "Battleaxe": 4, "Flail": 2, "Glaive": 6, "Greataxe": 7, "Greatsword": 6, "Halberd": 6, "Lance": 6, "Longsword": 3, "Maul": 10, "Morningstar": 4, "Pike": 18, "Rapier": 2, "Scimitar": 3, "Shortsword": 2, "Trident": 4, "War pick": 2, "Warhammer": 2, "Whip": 3, "Blowgun": 1, "Hand crossbow": 3, "Heavy crossbow": 18, "Longbow": 2, "Net": 3, "Arrows (20)": 1, "Blowgun needles (50)": 1, "Crossbow bolts (20)": 1.5, "Sling bullets (20)": 1.5, "Padded armor": 8, "Leather armor": 10, "Studded leather armor": 13, "Hide armor": 12, "Chain shirt": 20, "Scale mail": 45, "Breastplate": 20, "Half plate": 40, "Ring mail": 40, "Chain mail": 55, "Splint armor": 60, "Plate armor": 65, "Shield": 6, "Abacus": 2, "Backpack": 5, "Ball bearings (1,000)": 2, "Barrel": 70, "Basket": 2, "Bedroll": 7, "Bell": 0, "Blanket": 3, "Block and tackle": 5, "Book": 5, "Glass bottle": 2, "Bucket": 2, "Caltrops (20)": 2, "Candle": 0, "Map or scroll case": 1, "Chain (10 feet)": 10, "Chalk": 0, "Chest": 25, "Climber's kit": 12, "Crowbar": 5, "Fishing tackle": 4, "Flask or tankard": 1, "Grappling hook": 4, "Hammer": 3, "Sledgehammer": 10, "Healer's kit": 3, "Hourglass": 1, "Hunting trap": 25, "Ink (1 ounce bottle)": 0, "Ink pen": 0, "Jug or pitcher": 4, "Ladder (10 feet)": 25, "Lamp": 1, "Bullseye lantern": 2, "Hooded lantern": 2, "Lock": 1, "Magnifying glass": 0, "Manacles": 6, "Mess kit": 1, "Steel mirror": 0.5, "Oil (flask)": 1, "Paper (one sheet)": 0, "Parchment (one sheet)": 0, "Perfume (vial)": 0, "Miner's pick": 10, "Piton": 0.25, "Pole (10 feet)": 7, "Iron pot": 10, "Pouch": 1, "Quiver": 1, "Portable ram": 35, "Hempen rope (50 feet)": 10, "Silk rope (50 feet)": 5, "Sack": 0.5, "Merchant's scale": 3, "Sealing wax": 0, "Shovel": 5, "Signal whistle": 0, "Signet ring": 0, "Soap": 0, "Spellbook (blank)": 3, "Iron spikes (10)": 5, "Spyglass": 1, "Two-person tent": 20, "Tinderbox": 1, "Torch": 1, "Vial": 0, "Waterskin": 5, "Whetstone": 1, "Common clothes": 3, "Traveler's clothes": 4, "Costume": 4, "Robes": 4, "Fine clothes": 6, "Cold-weather clothes": 5, "Component pouch": 2, "Arcane focus: crystal": 1, "Arcane focus: orb": 3, "Arcane focus: rod": 2, "Arcane focus: staff": 4, "Arcane focus: wand": 1, "Druidic focus: sprig of mistletoe": 0, "Druidic focus: yew wand": 1, "Holy symbol: amulet": 1, "Holy symbol: emblem": 0, "Holy symbol: reliquary": 2, "Holy water (flask)": 1, "Prayer beads": 0, "Acid (vial)": 1, "Alchemist's fire (flask)": 1, "Antitoxin (vial)": 0, "Alchemist's supplies": 8, "Brewer's supplies": 9, "Calligrapher's supplies": 5, "Carpenter's tools": 6, "Cartographer's tools": 6, "Cobbler's tools": 5, "Cook's utensils": 8, "Glassblower's tools": 5, "Jeweler's tools": 2, "Leatherworker's tools": 5, "Mason's tools": 8, "Painter's supplies": 5, "Potter's tools": 3, "Smith's tools": 8, "Tinker's tools": 10, "Weaver's tools": 5, "Woodcarver's tools": 5, "Disguise kit": 3, "Herbalism kit": 3, "Navigator's tools": 2, "Thieves' tools": 1, "Dice set": 0, "Playing card set": 0, "Dragonchess set": 0.5, "Bagpipes": 6, "Drum": 3, "Dulcimer": 10, "Flute": 1, "Lute": 2, "Lyre": 2, "Horn": 2, "Pan flute": 2, "Shawm": 1, "Viol": 1, "Poisoner's kit": 2, "Forgery kit": 5, "Bit and bridle": 1, "Feed (per day)": 10, "Riding saddle": 25, "Military saddle": 30, "Pack saddle": 15, "Saddlebags": 8, "Ale (gallon)": 8, "Bread (loaf)": 0.5, "Cheese (hunk)": 0.5, "Meat (chunk)": 1, "Common wine (pitcher)": 4, "Fine wine (bottle)": 1.5, "Rations (1 day)": 2};
  var ITEMS = RAW.map(function (line) {
    var p = line.split('|');
    var w = WEIGHT[p[0]]; if (w === undefined) w = (p[1] === 'p' || p[1] === 'z') ? 0.5 : (['m', 'v', 'b', 's'].indexOf(p[1]) >= 0 ? null : 0);
    return { name: p[0], kind: p[1], price: parseFloat(p[2]), size: parseInt(p[3], 10), tags: p[4] ? p[4].split(',') : [], weight: w };
  });
  // Dornish steel: Stonehelm's dwarf-forged steel, in every metal weapon and every metal armor and shield. Three times the price,
  // sold from towns up, and rare outside forge towns.
  ITEMS.filter(function (it) { return ['sw', 'mw', 'la', 'ma', 'ha', 'sh'].indexOf(it.kind) >= 0 && it.tags.indexOf('metal') >= 0; }).forEach(function (it) {
    ITEMS.push({ name: 'Dornish steel ' + it.name.charAt(0).toLowerCase() + it.name.slice(1), kind: it.kind, price: it.price * 3, size: Math.max(2, it.size), tags: it.tags.concat(['dornish']), weight: it.weight });
  });

  // What each kind of shop can carry. "Kinds" takes whole kinds; "tags" pulls in gear with those tags too.
  var SHOP_KINDS = {
    'General store': { kinds: ['g', 'c', 'f', 'gm'], skipTags: ['luxury', 'magic'], about: 'Everyday gear, food and clothes.' },
    'Blacksmith': { kinds: ['sw', 'mw'], tags: ['metal'], extra: ['Smith\'s tools'], skipKinds: ['la', 'ma', 'ha', 'sh', 'rw', 'am'], about: 'Blades, axes, hammers and ironwork.' },
    'Armorer': { kinds: ['la', 'ma', 'ha', 'sh'], about: 'Armor and shields.' },
    'Bowyer & fletcher': { kinds: ['rw', 'am'], extra: ['Quiver'], about: 'Bows, crossbows and ammunition.' },
    'Alchemist': { kinds: ['p'], skipTags: ['magic'], extra: ['Alchemist\'s supplies', 'Herbalism kit', 'Healer\'s kit', 'Vial', 'Glass bottle', 'Oil (flask)', 'Spellsalt', 'Brimstone Bloom', 'Ghostcap Mushroom', 'Grave Lotus Petal', 'Glowfly Gland'], magicFrom: 3, about: 'Acids, fires, cures and potions.' },
    'Tailor & outfitter': { kinds: ['c'], extra: ['Backpack', 'Pouch', 'Sack', 'Bedroll', 'Blanket', 'Two-person tent', 'Saddlebags', 'Weaver\'s tools', 'Leatherworker\'s tools', 'Cobbler\'s tools'], about: 'Clothes, packs and camping cloth.' },
    'Stables': { kinds: ['m', 'tk', 'v'], about: 'Mounts, tack, carts and wagons.' },
    'Shipwright & chandler': { kinds: ['b'], tags: ['nautical'], about: 'Boats and ship\'s supplies.' },
    'Tavern & inn': { kinds: ['f'], tags: ['lodging'], skipKinds: ['p'], about: 'Food, drink and a bed.' },
    'Temple': { kinds: ['h'], tags: ['holy'], extra: ['Potion of healing', 'Healer\'s kit', 'Candle'], skipKinds: ['c'], about: 'Holy goods, healing and rites.' },
    'Magic shop': { kinds: ['fo', 'rg'], tags: ['magic'], extra: ['Ink (1 ounce bottle)', 'Ink pen', 'Parchment (one sheet)', 'Book'], about: 'Foci, components and potions.' },
    'Tinker & toolmaker': { kinds: ['t', 'k', 'gm', 'i'], extra: ['Lock', 'Abacus', 'Hourglass', 'Magnifying glass', 'Merchant\'s scale'], about: 'Tools, kits, locks and instruments.' },
    'Wandering merchant': { wander: true, about: 'On the road with whatever he picked up: oddities, curiosities and a few useful things. Different every time you meet him.' },
    'Fence': { kinds: ['x', 'sw', 'mw', 'rw', 'la', 'ma', 'ha', 'sh'], fence: true, about: 'Stolen goods and things the law won\'t sell. Never asks your name.' },
    'Bookseller': { kinds: [], special: 'books', about: 'Books, sets of books to collect, and shelves to keep them on.' },
    'Trophy hall': { kinds: [], special: 'trophies', about: 'Monster trophies, mounted heads, old coins and cases to show them off.' },
    'Cheesemaker': { kinds: [], special: 'cheese', about: 'Cheese from any milk you can name.' },
    'Artist\'s studio': { kinds: [], special: 'art', about: 'Paintings, sculptures and portraits to order.' },
    'Jeweller': { kinds: [], special: 'jewel', about: 'Rings, chains and gems. Gold and silver are worked only under the royal licence.' },
    'Enchanter': { kinds: [], special: 'enchant', about: 'Enchanting, identifying and mending magic, with scroll-making supplies.' },
    'Clockworks': { kinds: [], special: 'clockwork', about: 'Clockwork things that each do one job, plus winding, mending and building to order.' }
  };

  // What a place's tags do to its shops.
  var PLACE_TAGS = {
    trade: { about: 'Trade hub: more variety, better prices.' },
    port: { about: 'Sea port: ships, nautical gear, imports.' },
    river: { about: 'River town: rowboats and keelboats.' },
    mining: { about: 'Mining town: picks, rope and lamps, almost no weapons or armor.' },
    forge: { about: 'Forge town: weapons and armor even here, and cheaper.' },
    farming: { about: 'Farm country: cheap food and animals, few luxuries.' },
    frontier: { about: 'Frontier: survival gear, few luxuries, higher prices.' },
    holy: { about: 'Holy site: more holy goods and rites.' },
    military: { about: 'Garrison: plenty of weapons and armor.' },
    remote: { about: 'Remote: everything costs more.' },
    fishing: { about: 'Fishing: fish, nets and boats. Feeds the coast.' },
    salt: { about: 'Salt pans: salt to cure fish and meat, a staple export.' },
    grain: { about: 'River granary town: ships grain and flour down the river, a staple export.' },
    timber: { about: 'Timber: logs and planks. Emberwood timber is the best for ships: almost fireproof until lit, never used for houses.' },
    stone: { about: 'Quarry: cut stone for castles and cathedrals.' },
    wool: { about: 'Sheep country: wool, mutton and dairy.' },
    cloth: { about: 'Cloth and dye: weavers, dyers and tailors.' },
    wine: { about: 'Vineyards: wine and fine drink.' },
    brewing: { about: 'Brewing: ale, cider and malt.' },
    shipyard: { about: 'Shipyard or naval stores: hulls, tar, rope and sailcloth.' },
    horses: { about: 'Horse trade: mounts, tack and stables.' },
    scholarly: { about: 'Learning: a school, library or university.' },
    coal: { about: 'Coal: fuel for forges and cities. Found wherever there is a seam.' },
    charcoal: { about: 'Charcoal burners: fuel for forges and smiths. Emberwood charcoal burns hottest of all.' }
  };


  // Wandering merchants: who they are and what they sell. "base" borrows a shop kind's stock; "extra" adds named items;
  // "odd" is how many oddities they carry (min, max). A trade with no base sells oddities plus a few useful things.
  var TRADES = {
    'Bug dealer': { special: 'bugs', unique: true, about: 'Insects, each one rare, each one priced like it.' },
    'Curio dealer': { odd: [5, 9], about: 'Oddities, curiosities and whatever caught his eye on the road.' },
    'Tome seller': { extra: ['Book', 'Spellbook (blank)', 'Ink (1 ounce bottle)', 'Ink pen', 'Paper (one sheet)', 'Parchment (one sheet)', 'Map or scroll case', 'Sealing wax', 'Calligrapher\'s supplies', 'Book of truly terrible poetry', 'Map to a place that may not exist'], odd: [0, 2], about: 'Books, paper, ink and the odd strange map.' },
    'Wandering blacksmith': { base: 'Blacksmith', odd: [0, 1], about: 'A forge on wheels: blades, tools and repairs.' },
    'Roving armorer': { base: 'Armorer', odd: [0, 1], about: 'Armor and shields, a little worn from the road.' },
    'Traveling alchemist': { base: 'Alchemist', odd: [1, 2], about: 'Potions, acids and things that bubble.' },
    'Herbalist': { extra: ['Brimstone Bloom', 'Ghostcap Mushroom', 'Grave Lotus Petal', 'Herbalism kit', 'Healer\'s kit', 'Antitoxin (vial)', 'Potion of healing', 'Glowing mushroom', 'Vial', 'Glass bottle', 'Soap', 'Perfume (vial)', 'Rations (1 day)'], odd: [0, 2], about: 'Herbs, poultices and cures, some of them real.' },
    'Tinker': { base: 'Tinker & toolmaker', odd: [1, 3], about: 'Tools, locks, gadgets and repairs.' },
    'Relic peddler': { base: 'Temple', odd: [1, 3], about: 'Holy symbols, blessed water and "genuine" relics.' },
    'Animal trader': { base: 'Stables', odd: [0, 2], about: 'Mounts, pack animals and tack.' },
    'Bowyer': { base: 'Bowyer & fletcher', odd: [0, 1], about: 'Bows, crossbows and arrows.' },
    'Cloth merchant': { base: 'Tailor & outfitter', odd: [0, 2], about: 'Clothes, cloaks, packs and tents.' },
    'Cook with a cart': { extra: ['Rations (1 day)', 'Bread (loaf)', 'Cheese (hunk)', 'Meat (chunk)', 'Ale (gallon)', 'Common wine (pitcher)', 'Fine wine (bottle)', 'Smoked basilisk jerky', 'Iron pot', 'Mess kit', 'Cook\'s utensils'], odd: [0, 1], about: 'Hot food, cold drink and road supplies.' },
    'Shady dealer': { base: 'Fence', odd: [1, 3], about: 'Doesn\'t ask where you got it. Doesn\'t say where he did.' },
    'Map seller': { extra: ['Map or scroll case', 'Cartographer\'s tools', 'Navigator\'s tools', 'Map to a place that may not exist', 'Spyglass', 'Parchment (one sheet)', 'Ink (1 ounce bottle)'], odd: [1, 3], about: 'Maps of everywhere, some of them accurate.' },
    'Instrument seller': { extra: ['Bagpipes', 'Drum', 'Dulcimer', 'Flute', 'Lute', 'Lyre', 'Horn', 'Pan flute', 'Shawm', 'Viol', 'Music box that plays backwards'], odd: [0, 2], about: 'Instruments, strings and songs for sale.' },
    'Trinket mage': { base: 'Magic shop', odd: [1, 3], about: 'Foci, components and small magic.' },
    'Gambler': { extra: ['Dice set', 'Playing card set', 'Dragonchess set', 'Lucky rabbit\'s foot (one toe missing)', 'Coin of a fallen empire', 'Fine wine (bottle)'], odd: [1, 3], about: 'Games of chance, and things won at them.' }
  };
  var WANDER_RACES = {
    'Human': ['Aldous', 'Brenna', 'Cedric', 'Mirela', 'Osric', 'Tamsin', 'Wendel', 'Yara', 'Gideon', 'Hester'],
    'Dwarf': ['Bofrin', 'Dagny', 'Hargrim', 'Runa', 'Thrain', 'Vistra', 'Orsik', 'Helja'],
    'Halfling': ['Bramble', 'Cora', 'Pip', 'Merry', 'Tobold', 'Wren', 'Fennick', 'Daisy'],
    'Gnome': ['Bimble', 'Fizzwick', 'Nissa', 'Orryn', 'Tink', 'Zook', 'Wizzle', 'Ellywick'],
    'Orc': ['Grosh', 'Murga', 'Thokk', 'Ushna', 'Bazrak', 'Volga'],
    'Half-Orc': ['Dench', 'Krusk', 'Ovak', 'Sutha', 'Mhurren', 'Engong'],
    'Goliath': ['Aukan', 'Kuori', 'Maveith', 'Thalai', 'Gae-Al', 'Nalla'],
    'Infernite': ['Akmenos', 'Bryseis', 'Criella', 'Damakos', 'Orianna', 'Mordai', 'Rieta', 'Leucis'],
    'Dragonborn': ['Arjhan', 'Kriv', 'Sora', 'Thava', 'Medrash', 'Nala'],
    'Kobold': ['Snarl', 'Kib', 'Tazzik', 'Meepo', 'Rikka', 'Skivv'],
    'Lizardfolk': ['Garurt', 'Sesk', 'Thurk', 'Achuak', 'Vush', 'Ikalk'],
    'Shellback': ['Gar', 'Nulka', 'Quee', 'Tibor', 'Wollo', 'Xelbuk', 'Socratoise', 'Plato'],
    'Corvin': ['Creak', 'Rattle', 'Chime', 'Hush', 'Scratch', 'Whistle'],
    'Goblin': ['Nix', 'Grib', 'Skreech', 'Toadbelly', 'Blix', 'Wort'],
    'Felari': ['Five Timber', 'Smoke on Water', 'Two Dry Cloaks', 'Bright Thread', 'Cloud on the Mountain'],
    'Mossborn': ['Moss', 'Oakhollow', 'Fernwhistle', 'Barrow'],
    'Bugbear': ['Klarg', 'Grumble', 'Hrud', 'Mog'],
    'Half-Elf': ['Ilvan', 'Seren', 'Tavian', 'Lirael'],
    'Gnoll': ['Yeenrik', 'Grawl', 'Hackle']
  };
  var QUIRKS = [
    'Haggles for the joy of it and is disappointed if you pay full price.',
    'Talks to their pack animal more than to customers.',
    'Swears every item has a story, and tells all of them.',
    'Deeply suspicious of anyone with clean boots.',
    'Speaks only in questions.',
    'Laughs at their own jokes before finishing them.',
    'Insists they used to be an adventurer, and has the scars to prove it.',
    'Collects one strange thing from every customer, and asks for it politely.',
    'Is clearly running from someone, and keeps checking the road behind.',
    'Philosophizes about everything, especially the price.',
    'Whispers prices as if they were secrets.',
    'Is very, very old and has seen everything twice.',
    'Owes money to half the merchants in the isles.',
    'Gives a discount to anyone who can make them laugh.',
    'Never gives a straight answer about where the goods came from.',
    'Is unfailingly cheerful, which is unsettling.',
    'Is traveling with a large, silent bodyguard who never introduces themself.',
    'Reads fortunes on the side, for a small extra fee.',
    'Claims everything is "slightly magic." It is not.',
    'Has a pet that steals small items from customers, and returns them for a fee.'
  ];

  window.AVARENTH_ITEMS = { trades: TRADES, wanderRaces: WANDER_RACES, quirks: QUIRKS, items: ITEMS, shopKinds: SHOP_KINDS, placeTags: PLACE_TAGS, sizes: ['Hamlet', 'Village', 'Town', 'City', 'Capital'] };
})();
