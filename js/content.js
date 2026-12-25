// All build data shown by the companion. Passive paths live in data/paths.js.
// Sources: Maxroll planners jr1ndh02 (Duelist) and w675g80h (Monk), Path of Building 2 game data, patch 1.0.1.

// Support gem name -> minimum Uncut Support level. 0 = lineage support (drop or trade only).
const SUP = {
  'Rage I':1,'Rapid Attacks I':1,'Elemental Armament I':1,'Lightning Attunement':1,'Volt':2,'Raging Cry':2,'Tireless':1,'Echoing Cry':4,
  'Rapid Attacks II':4,'Charge Profusion I':1,'Charge Profusion II':5,'Rage II':4,'Rage III':5,'Heightened Charges':2,'Momentum':2,'Vampirism':1,
  'Close Combat I':3,'Rageforged II':5,'Prolonged Duration II':3,'Blazing Critical':4,'Life Leech III':5,'Magnified Area II':3,'Refraction II':3,
  'Cooldown Recovery II':4,'Ancestral Advantage':3,'Eroding Sands':1,'Mobility':3,
  "Atalui's Bloodletting":0,"Meginord's Pride":0,"Daresso's Passion":0,"Uruk's Smelting":0,"Zerphi's Infamy":0,
  'Harmonic Remnants II':3,'Abundant Remnants II':4,'Remnant Potency':3,'Remnant Resonance':5,'Concentrated Area':1,'Escalating Poison':1,
  'Deadly Poison I':2,'Deadly Poison II':4,'Long Fuse I':4,'Long Fuse II':5,'Prolonged Duration I':1,'Swift Affliction I':1,'Swift Affliction II':3,
  'Deliberation':3,'Bursting Plague':2,'Magnified Area I':1,'Chaos Mastery':5,'Persistent Ground I':2,'Persistent Ground II':5,'Encroaching Ground':2,
  'Conceal':1,'Withering Touch':1,'Corrosion':1,'Fork':3,'Maim':2,'Blinding Potency':5,'Astral Projection':3,'Exploit Weakness':2,'Stoicism II':5,
  'Beguiling Shades':3,'Cursed Ground':3,'Heightened Curse':5,
  "Khatal's Rejuvenation":0,"Arakaali's Lust":0,"Uul-Netol's Embrace":0,"Tacati's Ire":0,"Vorana's Siege":0,'Her Declaration':0
};

// Everything build-specific, keyed by build id (same ids as data/paths.js).
const BUILDS = {
duel: {
  cls:'Duelist', asc:'Master at Arms', name:'Eviscerate', pick:true,
  facts:[['Weapon','2H sword, then two of them'],['Damage','Physical'],['Main skill','Eviscerate'],['Difficulty','Medium'],['Core unique','Greentusk ×2']],
  planner:'https://maxroll.gg/poe2/planner/jr1ndh02',
  guide:'https://maxroll.gg/poe2/build-guides/eviscerate-master-at-arms-build-guide',
  // Level ranges that switch skills, gear and rotations.
  stages:[
    {id:'lvl', from:1, to:40, name:'Two-hander'},
    {id:'swap',from:41,to:64, name:'Eviscerate swap'},
    {id:'end', from:65,to:100,name:'Endgame'}
  ],
  // skill: t = uncut gem level, lv = character level it unlocks
  skills:{
    'Bloodied Blade':{t:1,lv:1,attr:'',role:'Main attack',what:'Two-slash whirl. Hold it for Ready Stance.'},
    'Charged Slash':{t:1,lv:1,attr:'',role:'Clear',what:'From Ready Stance: chaining lightning.'},
    'Infernal Cry':{t:3,lv:6,attr:'14 Str',role:'Warcry',what:'Empowers your next melee attacks.'},
    'Herald of Ash':{t:4,lv:10,attr:'21 Str',role:'Spirit buff',what:'Overkills explode and ignite.'},
    'Skewer':{t:7,lv:22,attr:'24 Str · 24 Dex',role:'Gap close',what:'Dash in, inflict a Weakness.'},
    'Engage':{t:1,lv:1,attr:'',role:'Charge maker',what:'Consumes Parried for a Frenzy Charge.'},
    'Eviscerate':{t:11,lv:41,attr:'41 Str · 41 Dex',role:'Main damage',what:'Spends Frenzy, teleports between enemies.'},
    'War Banner':{t:4,lv:10,attr:'13 Str · 13 Dex',role:'Boss buff',what:'Full Glory: place a damage aura.'},
    'Slicing Winds':{t:7,lv:22,attr:'24 Str · 24 Dex',role:'Buff',what:'Spends Frenzy for wind blades.'},
    'Rending Dash':{t:5,lv:14,attr:'17 Str · 17 Dex',role:'Dash + cull',what:'Detonates wind blades. Your escape.'},
    'Sandblast':{t:13,lv:52,attr:'51 Str · 51 Dex',role:'Armour break',what:'Full Glory: sand disk around you.'},
    'Scavenged Plating':{t:4,lv:10,attr:'21 Str',role:'Spirit defence',what:'Broken armour becomes your armour.'},
    'Overwhelming Presence':{t:8,lv:26,attr:'48 Str',role:'Spirit aura',what:'Easier stuns and ailments.'},
    'Blood of the Arena':{t:0,lv:0,attr:'',role:'Ascendancy',what:'Blood Loss and leech. From Pit Fighter.'},
    'Parry':{t:0,lv:10,attr:'',role:'Parry',what:'Granted by Greentusk.'}
  },
  // Gems per stage; set = weapon set, sup = supports in socket order.
  loadout:{
    lvl:[
      {s:'Bloodied Blade',sup:['Rage I','Rapid Attacks I']},
      {s:'Charged Slash',sup:['Elemental Armament I','Lightning Attunement','Volt']},
      {s:'Infernal Cry',sup:['Raging Cry','Tireless']},
      {s:'Herald of Ash',sup:[]},
      {s:'Skewer',sup:['Rapid Attacks I']}
    ],
    swap:[
      {s:'Eviscerate',set:'I',sup:['Heightened Charges','Momentum','Vampirism','Close Combat I'],isNew:'Replaces Bloodied Blade'},
      {s:'Engage',set:'II',sup:['Rapid Attacks II','Charge Profusion I','Rage II'],isNew:'New'},
      {s:'Infernal Cry',set:'II',sup:['Raging Cry','Tireless','Echoing Cry']},
      {s:'War Banner',sup:[],isNew:'New'},
      {s:'Herald of Ash',sup:[]},
      {s:'Skewer',set:'II',sup:['Rapid Attacks II']}
    ],
    end:[
      {s:'Eviscerate',set:'I',sup:['Heightened Charges',"Atalui's Bloodletting",'Vampirism','Momentum','Rageforged II'],tip:"No Atalui's yet? Use Heavy Swing."},
      {s:'Engage',set:'II',sup:['Charge Profusion II','Rapid Attacks II','Rage III','Ancestral Advantage'],tip:'Gem can stay low level.'},
      {s:'Slicing Winds',set:'III',sup:['Prolonged Duration II','Heightened Charges','Blazing Critical','Life Leech III'],isNew:'New'},
      {s:'Rending Dash',set:'I',sup:['Rapid Attacks II','Charge Profusion II',"Meginord's Pride",'Life Leech III'],isNew:'Replaces Skewer'},
      {s:'Infernal Cry',set:'III',sup:['Raging Cry','Echoing Cry','Tireless','Cooldown Recovery II']},
      {s:'Sandblast',set:'III',sup:['Eroding Sands','Prolonged Duration II',"Uruk's Smelting","Zerphi's Infamy",'Momentum'],isNew:'New at 52'},
      {s:'War Banner',sup:['Magnified Area II','Prolonged Duration II',"Daresso's Passion",'Refraction II']},
      {s:'Scavenged Plating',sup:['Prolonged Duration II'],isNew:'New'},
      {s:'Overwhelming Presence',sup:[],isNew:'New'},
      {s:'Blood of the Arena',sup:[]},
      {s:'Parry',sup:['Mobility']}
    ]
  },
  spirit:{lvl:'Herald of Ash (30).',swap:'War Banner → Herald of Ash.',end:'War Banner → Scavenged Plating → Overwhelming Presence. 90 base plus support costs.'},
  // Ascendancy rows: order, where, what to take, why.
  asc:[
    ['1st','Trial of the Sekhemas, Act 2','Passive Points → Manifold Master','3rd weapon set. 20% lower weapon attribute needs.'],
    ['2nd','Trial of Chaos, Act 3','Armour and Evasion → Formative Years: Pit Fighter','Grants Blood of the Arena.'],
    ['3rd','Level 60+ trial','Armour and Evasion → Defensive Styles: Abundance','Leech can overflow max life.'],
    ['4th','Level 75+ trial','Attack Damage → Traditions of Combat','Planner takes Karui. Take Vaal if attributes are short.']
  ],
  mastery:'Manifold Master free masteries: set I Ruin, set II Determination, set III Pinpoint.',
  anoint:'Amulet anoints: Frenetic, Fervour, Bestial Rage, Viridi’s Will.',
  // Button order per situation; the second value is a hint.
  rot:{
    lvl:{
      'Packs':[['Hold Bloodied Blade','Ready Stance'],['Charged Slash','chains through']],
      'Rares':[['Skewer','close in'],['Infernal Cry'],['Bloodied Blade','repeat']],
      'Bosses':[['Infernal Cry'],['Bloodied Blade'],['Charged Slash','from stance'],['Cry again','on cooldown']],
      'Danger':[['Dodge roll'],['Skewer','back in when safe']]
    },
    swap:{
      'Packs':[['Engage'],['Eviscerate']],
      'Rares':[['Infernal Cry'],['Engage'],['Eviscerate']],
      'Bosses':[['War Banner','when full'],['Infernal Cry'],['Engage'],['Eviscerate'],['Repeat last two']],
      'Danger':[['Dodge roll'],['Re-engage']]
    },
    end:{
      'Packs':[['Sandblast','when full'],['Engage'],['Eviscerate']],
      'Rares':[['Infernal Cry'],['Engage'],['Eviscerate']],
      'Bosses':[['War Banner'],['Sandblast'],['Engage'],['Slicing Winds'],['Infernal Cry'],['Engage'],['Eviscerate'],['Rending Dash']],
      'Very tanky':[['Keep Banner + Winds up'],['Engage → Eviscerate','loop'],['Re-Cry on cooldown']],
      'Lazy boss':[['War Banner'],['Infernal Cry'],['Sandblast'],['Engage → Eviscerate','loop']],
      'Danger':[['Dodge roll'],['Rending Dash','out']]
    }
  },
  // Per stage: a priority note, then stats per slot, most important first.
  gear:{
    lvl:{note:'Damage first: a fresh 2H sword every few levels beats any single stat.',slots:{
      'Weapon (2H sword)':['Highest physical damage','% phys or flat phys','Attack speed'],
      'Helmet':['Life','Resistances'],'Body':['Life','Resistances'],'Gloves':['Flat lightning to attacks','Life'],
      'Boots':['Movement speed','Resistances'],'Rings ×2':['Flat phys to attacks','Resistances'],'Belt':['Life','Resistances'],
      'Amulet':['Life','Resistances'],'Flasks':['Life + Mana, upgrade often']
    }},
    swap:{note:'Get two Greentusks before you refund anything.',slots:{
      'Set I: 2H sword':['% physical damage','Flat physical','Melee skill levels'],
      'Set II: Greentusk ×2':['Both hands','No Greentusk: 1H sword + buckler, parry by hand'],
      'Helmet':['Life','Fire + cold res','Armour applies to elemental'],'Body':['Life','Resistances','Armour applies to elemental'],
      'Gloves':['+ melee skill levels','Life','Phys damage'],'Boots':['20% movement speed','Life','Res'],
      'Rings ×2':['Lightning res','Other res','Life'],'Amulet':['Life','All resistances'],'Flask':['Instant life flask']
    }},
    end:{note:'Weapon first, then +levels, then defences.',slots:{
      'Set I: two 2H swords':['Greatsword base (lvl 73)','Huge % phys (~230%+)','Flat phys','Up to +5 melee levels','Attack speed','2 Perfect runes'],
      'Set II: Greentusk ×2':['Keep them'],
      'Set III: 2H sword + targe':['Planner: utility targe','Optional'],
      'Helmet':['Life','% armour','Armour applies to elemental + chaos','Res'],'Body':['High life','Armour','Chaos res'],
      'Gloves':['+2 melee levels','Life','Lightning damage','Leech'],'Boots':['30% movement speed','Life','Res'],
      'Amulet':['+3 melee levels','Life','% max life'],'Rings ×2':['Life','Res','Leech'],'Belt':['Life','Res','Armour'],
      'Charms + flasks':['Life/mana recovery charms','Mana flask']
    }}
  },
  // Rows: item, base, required level, when to get it, importance, cheaper option.
  uniques:[
    ['Greentusk ×2','Sanctuary Sword',10,'At 41, for the swap','Core','1H sword + buckler and parry by hand'],
    ['Heart of the Well','Diamond jewel','—','Late endgame','Luxury','Any good rare jewel. 56% of ladder runs it'],
    ["Atalui's Bloodletting",'Lineage support','—','When affordable','Strong','Heavy Swing']
  ],
  targets:['Fire, cold, lightning at 75%','Chaos res at 0+ early, higher later','Top ladder players run about 2,500–4,000 life','Keep an instant life flask']
},

monk: {
  cls:'Monk', asc:'Acolyte of Chayula', name:'Poisonburst Arrow', pick:false,
  facts:[['Weapon','Bow + quiver'],['Damage','Poison / chaos'],['Main skill','Poisonburst Arrow'],['Difficulty','Easy'],['Core unique','None']],
  planner:'https://maxroll.gg/poe2/planner/w675g80h',
  guide:'https://maxroll.gg/poe2/build-guides/poisonburst-arrow-acolyte-of-chayula-build-guide',
  // Level ranges that switch skills, gear and rotations.
  stages:[
    {id:'camp',from:1, to:64, name:'Campaign'},
    {id:'map', from:65,to:89, name:'Mapping'},
    {id:'max', from:90,to:100,name:'Min-max'}
  ],
  skills:{
    'Poisonburst Arrow':{t:1,lv:1,attr:'',role:'Main attack',what:'Poison burst on hit. Your clear.'},
    'Vine Arrow':{t:3,lv:6,attr:'14 Dex',role:'Single target',what:'Plant that slows and rots.'},
    'Wind Dancer':{t:4,lv:10,attr:'21 Dex',role:'Spirit defence',what:'Stacking evasion buff.'},
    'Plague Bearer':{t:4,lv:10,attr:'21 Dex',role:'Burst button',what:'Stores poison. Release at 100%.'},
    'Toxic Growth':{t:5,lv:14,attr:'28 Dex',role:'Single target',what:'Pustules that detonate. Big spike.'},
    'Gas Arrow':{t:7,lv:22,attr:'41 Dex',role:'Area',what:'Necrotic poison cloud.'},
    'Herald of Plague':{t:8,lv:26,attr:'48 Dex',role:'Spirit clear',what:'Poison spreads on kill. Buffed in 1.0.1.'},
    'Blasphemy':{t:8,lv:26,attr:'48 Int',role:'Spirit aura',what:'Turns your curse into an aura.'},
    'Despair':{t:9,lv:31,attr:'57 Int',role:'Curse',what:'Lowers chaos resistance. Goes in Blasphemy.'},
    'Ghost Dance':{t:4,lv:10,attr:'13 Dex · 13 Int',role:'Spirit defence',what:'Recovers energy shield when hit.'},
    'Shroud':{t:1,lv:1,attr:'',role:'Escape',what:'Dash + stealth. Needs a dagger.'},
    'Into the Breach':{t:0,lv:0,attr:'',role:'Ascendancy',what:'Flames of Chayula appear around you.'},
    'Archon of Chayula':{t:0,lv:0,attr:'',role:'Boss burst',what:'Full Glory: become the Archon.'}
  },
  // Gems per stage; set = weapon set, sup = supports in socket order.
  loadout:{
    camp:[
      {s:'Poisonburst Arrow',sup:['Bursting Plague','Escalating Poison']},
      {s:'Vine Arrow',sup:['Prolonged Duration I','Swift Affliction I','Deliberation']},
      {s:'Toxic Growth',sup:['Concentrated Area','Escalating Poison','Deadly Poison II','Long Fuse I']},
      {s:'Herald of Plague',sup:[],tip:'First Spirit buff to equip.'},
      {s:'Plague Bearer',sup:['Magnified Area I','Chaos Mastery']},
      {s:'Wind Dancer',sup:[]},
      {s:'Blasphemy',sup:[],tip:'Socket Despair inside.'},
      {s:'Gas Arrow',sup:['Deadly Poison I','Persistent Ground I','Encroaching Ground']},
      {s:'Into the Breach',sup:['Harmonic Remnants II','Abundant Remnants II','Remnant Potency'],tip:'After 1st Ascendancy.'},
      {s:'Shroud',set:'II',sup:['Rapid Attacks I','Conceal']}
    ],
    map:[
      {s:'Poisonburst Arrow',set:'I',sup:['Bursting Plague','Escalating Poison','Deadly Poison II','Fork','Swift Affliction II']},
      {s:'Toxic Growth',set:'I',sup:['Concentrated Area','Escalating Poison','Deadly Poison II','Long Fuse II',"Arakaali's Lust"]},
      {s:'Vine Arrow',set:'I',sup:['Prolonged Duration II','Deliberation','Swift Affliction II','Magnified Area II','Stoicism II']},
      {s:'Plague Bearer',set:'I',sup:['Chaos Mastery','Astral Projection','Deadly Poison II','Exploit Weakness','Magnified Area II']},
      {s:'Herald of Plague',sup:['Chaos Mastery']},
      {s:'Wind Dancer',sup:['Maim','Blinding Potency','Life Leech III']},
      {s:'Ghost Dance',sup:['Cooldown Recovery II'],isNew:'New'},
      {s:'Into the Breach',sup:['Harmonic Remnants II','Remnant Potency','Abundant Remnants II',"Khatal's Rejuvenation"]},
      {s:'Archon of Chayula',sup:['Prolonged Duration II','Magnified Area II','Withering Touch','Corrosion'],isNew:'After 4th Ascendancy'},
      {s:'Gas Arrow',set:'I',sup:['Deadly Poison II','Encroaching Ground','Persistent Ground II','Prolonged Duration II']},
      {s:'Shroud',set:'II',sup:['Rapid Attacks II','Conceal','Beguiling Shades','Rage III']}
    ],
    max:[
      {s:'Poisonburst Arrow',set:'I',sup:['Bursting Plague','Escalating Poison','Deadly Poison II','Fork','Swift Affliction II']},
      {s:'Toxic Growth',set:'I',sup:['Concentrated Area','Escalating Poison','Deadly Poison II','Long Fuse II',"Arakaali's Lust"]},
      {s:'Vine Arrow',set:'I',sup:['Prolonged Duration II','Deliberation','Swift Affliction II','Magnified Area II','Stoicism II']},
      {s:'Plague Bearer',set:'I',sup:['Astral Projection',"Tacati's Ire","Vorana's Siege",'Deadly Poison II','Exploit Weakness']},
      {s:'Despair',set:'II',sup:['Cursed Ground','Heightened Curse','Magnified Area II'],isNew:'Cast by hand'},
      {s:'Herald of Plague',sup:['Chaos Mastery']},
      {s:'Wind Dancer',sup:['Maim','Blinding Potency','Life Leech III']},
      {s:'Ghost Dance',sup:['Cooldown Recovery II','Her Declaration']},
      {s:'Into the Breach',sup:['Harmonic Remnants II','Remnant Potency','Abundant Remnants II',"Khatal's Rejuvenation",'Remnant Resonance']},
      {s:'Archon of Chayula',sup:['Prolonged Duration II','Magnified Area II','Withering Touch','Corrosion',"Uul-Netol's Embrace"]},
      {s:'Shroud',set:'II',sup:['Rapid Attacks II','Conceal','Beguiling Shades','Rage III']}
    ]
  },
  spirit:{camp:'Herald of Plague → Plague Bearer → Wind Dancer → Blasphemy. 30 each, so add as Spirit allows.',map:'Herald → Plague Bearer → Wind Dancer → Ghost Dance. Amulet and body need Spirit.',max:'Add Her Declaration only when Spirit allows.'},
  // Ascendancy rows: order, where, what to take, why.
  asc:[
    ['1st','Trial of the Sekhemas, Act 2','Skill Speed → Waking Dream','Grants Into the Breach.'],
    ['2nd','Trial of Chaos, Act 3','Skill Speed → Lucid Dreaming: Choice of Power','Stronger remnants, all flames purple.'],
    ['3rd','Level 60+ trial','Chaos Resistance → Chayula’s Gift','Chaos res doubled, +10% max.'],
    ['4th','Level 75+ trial','Chaos Damage → Archon of Chayula','Kill Tul and Esh in the Breach questline first.']
  ],
  mastery:'Use weapon set I for everything except Shroud and Despair (set II dagger).',
  anoint:'',
  // Button order per situation; the second value is a hint.
  rot:{
    camp:{
      'Packs':[['Vine Arrow','magic packs'],['Toxic Growth'],['Poisonburst','spam']],
      'Rares':[['Vine Arrow'],['Toxic Growth'],['Poisonburst'],['Plague Bearer','at 100%']],
      'Bosses':[['Vine Arrow'],['Toxic Growth'],['Poisonburst ×3'],['Toxic Growth'],['Plague Bearer','when full']],
      'Danger':[['Shroud','dagger set'],['Keep shooting from range']]
    },
    map:{
      'Packs':[['Poisonburst','spam'],['Plague Bearer','at 100%']],
      'Rares':[['Vine Arrow'],['Toxic Growth'],['Poisonburst']],
      'Bosses':[['Archon','when full'],['Vine Arrow ×2'],['Toxic Growth'],['Poisonburst'],['Toxic Growth'],['Plague Bearer']],
      'Danger':[['Shroud'],['Dodge roll']]
    },
    max:{
      'Packs':[['Poisonburst','spam'],['Plague Bearer','at 100%']],
      'Rares':[['Vine Arrow'],['Toxic Growth'],['Poisonburst']],
      'Bosses':[['Despair'],['Archon'],['Vine Arrow ×2'],['Toxic Growth','every other'],['Poisonburst'],['Plague Bearer']],
      'Danger':[['Shroud'],['Dodge roll']]
    }
  },
  // Per stage: a priority note, then stats per slot, most important first.
  gear:{
    camp:{note:'Act 1 feels slow until Toxic Growth at 14.',slots:{
      'Weapon (bow)':['Highest physical damage','Splinterheart at 16 is great'],'Quiver':['Flat elemental damage'],
      'Set II: 2 daggers':['Attack speed','Only for Shroud'],'Body':['Evasion / Energy Shield','Spirit'],
      'Amulet':['Spirit','Life'],'Helmet':['Life','Res','Evasion'],'Boots':['20% movement speed'],'Rings ×2':['Life','Res','Blackheart is fine'],
      'Flask':['Instant life flask']
    }},
    map:{note:'Physical damage on the bow drives your poison.',slots:{
      'Weapon (bow)':['~140%+ phys','+1 projectile','2 special runes'],'Quiver':['Flat damage','Life on kill'],
      'Gloves':['Plaguefinger'],'Body':['Evasion / ES','Spirit','Deflection'],'Amulet':['Spirit','Remnant effect','Life'],
      'Rings ×2':['Remnant effect','Res'],'Charms':['Nascent Hope (thawing)','Ruby charm'],'Helmet':['ES / Evasion','Life','Res'],'Boots':['30% movement speed','Res']
    }},
    max:{note:'All luxury. Skip what you cannot afford.',slots:{
      'Weapon (bow)':['~200% phys','High crit','+ projectile levels'],'Amulet':['+3 projectile levels','Spirit'],
      'Belt':['Mageblood or Headhunter (very rare)'],'Charms':['Rite of Passage (Cat)','The Fall of the Axe','Nascent Hope'],
      'Gloves':['Plaguefinger'],'Runes':['Craiceann’s Rune of Warding + The Hollowkeeper = curse immune']
    }}
  },
  // Rows: item, base, required level, when to get it, importance, cheaper option.
  uniques:[
    ['Splinterheart','Recurve Bow',16,'Campaign','Strong','Any high-phys bow'],
    ['Blackheart','Iron Ring','—','Campaign','Optional','Life + res ring'],
    ['Plaguefinger','Gauze Wraps','—','Start of maps','Strong','Rare ES/evasion gloves'],
    ['Nascent Hope','Thawing Charm',12,'Start of maps','Optional','Any thawing charm'],
    ['The Fall of the Axe','Silver Charm',10,'Endgame','Optional','Any silver charm'],
    ['Rite of Passage','Golden Charm',50,'Endgame','Luxury','Serpent version is cheaper than Cat'],
    ['Mageblood','Utility Belt',55,'Far endgame','Luxury','Rare life + res belt']
  ],
  targets:['Fire, cold, lightning at 75%','Chaos res is easy with Chayula’s Gift','Defence is evasion + energy shield + deflection','Upgrade energy shield before damage if you die']
}
};

// Campaign checklist. wp = weapon set points, sp = spirit, fire/cold/light = resist %.
// Items are [saved id, task, reward text, reward values]. Keep ids stable or ticks are lost.
const ACTS = [
 {name:'Act 1',lv:[1,15],hub:'Clearfell Encampment',boss:'Count Geonor',items:[
   ['a1a','Finding the Forge','Unlocks Salvage Bench',{}],
   ['a1b','Beira of the Rotten Pack (Clearfell)','+10% cold res',{cold:10}],
   ['a1c','The Crowbell (Hunting Grounds)','2 weapon set points',{wp:2}],
   ['a1d','King in the Mists (Freythorn)','+30 Spirit: right-click the skull',{sp:30}],
   ['a1e','Una’s Lute (Ogham Farmlands)','2 weapon set points',{wp:2}],
   ['a1f','Candlemass (Ogham Manor)','Extra life',{}],
   ['a1g','Forged in Blood (Mausoleum)','League reforging bench',{}]],
  duel:['Start: Bloodied Blade + Charged Slash','Lv 6 Infernal Cry, lv 10 Herald of Ash'],
  monk:['Start: Poisonburst Arrow','Lv 14 Toxic Growth, lv 16 Splinterheart']},
 {name:'Act 2',lv:[16,31],hub:'Ardura Caravan',boss:'Jamanra',items:[
   ['a2a','Kabala, Constrictor Queen (Keth)','2 weapon set points',{wp:2}],
   ['a2b','Clan Relics (altar, Valley of Titans)','+1 charm slot',{}],
   ['a2c','Final Letter (Deshar → Shambrin)','2 weapon set points',{wp:2}],
   ['a2d','Garukhan shrine (Spires of Deshar)','+10% lightning res',{light:10}],
   ['a2e','Trial of the Sekhemas','1st Ascendancy',{}]],
  duel:['Lv 22 Skewer','Ascend: Manifold Master'],
  monk:['Lv 22 Gas Arrow, lv 26 Herald of Plague','Ascend: Waking Dream']},
 {name:'Act 3',lv:[32,44],hub:'Ziggurat Encampment',boss:'Doryani',items:[
   ['a3a','Mighty Silverfist (Jungle Ruins)','2 weapon set points',{wp:2}],
   ['a3b','Venom Draught (give venom to Servi)','Pick stun threshold',{}],
   ['a3c','Blackjaw (Jiquani’s Machinarium)','+10% fire res',{fire:10}],
   ['a3d','Ignagduk (Azak Bog)','+30 Spirit',{sp:30}],
   ['a3e','Blood Sacrifice (Aggorat)','2 weapon set points',{wp:2}],
   ['a3f','Trial of Chaos (from Xyclucian)','2nd Ascendancy',{}]],
  duel:['Lv 41: THE SWAP to Eviscerate','Ascend: Pit Fighter'],
  monk:['Lv 31 Despair','Ascend: Lucid Dreaming']},
 {name:'Act 4',lv:[45,51],hub:'Kingsmarch',boss:'Tavakai',items:[
   ['a4a','Mist-shrouded Tome (Journey’s End → Tujen)','2 weapon set points',{wp:2}],
   ['a4b','White Silver Coin → Navali','2 weapon set points',{wp:2}],
   ['a4c','Navali’s Rest (free Matiki first)','+5% max mana',{}],
   ['a4d','Three tattoo tests','+res or +attributes',{}],
   ['a4e','Blind Beast (Isle of Kin) potion','+10% lightning res',{light:10}],
   ['a4f','Great White One (Whakapanu)','Pick the armour/evasion/ES lesson',{}],
   ['a4g','Goddess of Justice (Abandoned Prison)','Flask recovery',{}]],
  duel:['Tree moves to the endgame branch'],
  monk:['Keep bow current']},
 {name:'Act 5',lv:[52,59],hub:'The Hideaway, Oriath',boss:'Lumerius',items:[
   ['a5a','Mysterious Vial (Cisterns → Elwynian)','+5% max life',{}],
   ['a5b','Thrax’s book (Grand Arena)','2 weapon set points',{wp:2}],
   ['a5c','Gemcrust Skull (Blighted Crypt)','+40 Spirit',{sp:40}],
   ['a5d','Armando (Den of Pleasure)','2 weapon set points',{wp:2}]],
  duel:['Lv 52 Sandblast'],
  monk:['Fix resistances before Act 6']},
 {name:'Act 6',lv:[60,64],hub:'All That Remains',boss:'The Beast',items:[
   ['a6a','Oriana’s book (wait ~30s for the drop)','2 weapon set points',{wp:2}],
   ['a6b','The Beast (Nexus of Nightmare)','2 weapon set points',{wp:2}]],
  duel:['Lv ~63 Giant’s Blood, only when attributes fit','3rd Ascendancy: Abundance'],
  monk:['3rd Ascendancy: Chayula’s Gift','Switch to the mapping tree']},
 {name:'Maps',lv:[65,100],hub:'Ziggurat Refuge',boss:'Arbiters',items:[
   ['e1','Talk to Doryani: first Waystone','Atlas unlocks',{}],
   ['e2','Clear a Precursor Tower','Opens the Ancient Gateway',{}],
   ['e3','Western Enigma Chamber: Count Geonor','Tier 11+ waystone',{}],
   ['e4','Eastern Enigma Chamber: Doryani','Tier 11+ waystone',{}],
   ['e5','Arbiter of Ash','First pinnacle',{}],
   ['e6','Patriarch + Matriarch Halls','Tier 15+. One try only',{}],
   ['e7','Arbiter of Divinity','Main endgame boss',{}],
   ['e8','4th Ascendancy (level 75+)','Final ascendancy points',{}],
   ['e9','One league mechanic to its boss','Loot + its own tree',{}]],
  duel:['Arbiter of Ash first, then Divinity'],
  monk:['Do Breach early: Archon needs Tul + Esh']}
];

// Verdict scores out of 10. These are my judgement, not measured data. Higher is better.
// Rows are [metric, Duelist, Monk].
const SCORES = [
 ['Campaign levelling',8,6],['Early-game power',7,6],['Mid-game power',9,8],['Mapping speed',9,8],['Boss damage',10,7],
 ['Boss survivability',7,8],['Mapping survivability',8,8],['Single-target damage',10,7],['Clear speed',9,9],['Low-budget strength',7,8],
 ['High-investment ceiling',10,7],['Easy to play',6,8],['Gear independence',5,8],['Easy to maintain',6,8],['Patch resilience',5,7]
];
