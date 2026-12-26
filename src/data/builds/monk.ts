import type { Build } from '../../lib/types.ts';

// Sources: Maxroll planner w675g80h, Path of Building 2 game data, patch 1.0.1.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.
export const monk: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id:'monk', slug:'poisonburst-arrow-acolyte-of-chayula', classId:'monk', ascendancyId:'acolyte-of-chayula', color:'#ab95ff',
  cls:'Monk', ascendancy:'Acolyte of Chayula', name:'Poisonburst Arrow', pick:false,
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
    'Despair':{t:9,lv:31,attr:'57 Int',role:'Curse',what:'Lowers chaos resistance.'},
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
      {s:'Into the Breach',sup:['Harmonic Remnants II','Remnant Potency','Abundant Remnants II','Remnant Resonance']},
      {s:'Archon of Chayula',sup:['Prolonged Duration II','Magnified Area II','Withering Touch','Corrosion'],isNew:'After 4th Ascendancy'},
      {s:'Gas Arrow',set:'I',sup:['Deadly Poison II','Encroaching Ground','Persistent Ground II','Prolonged Duration II'],tip:'Shoot it under the boss.'},
      {s:'Shroud',set:'II',sup:['Rapid Attacks II','Conceal','Beguiling Shades','Rage III']}
    ],
    max:[
      {s:'Poisonburst Arrow',set:'I',sup:['Bursting Plague','Escalating Poison','Deadly Poison II','Fork','Swift Affliction II']},
      {s:'Toxic Growth',set:'I',sup:['Concentrated Area','Escalating Poison','Deadly Poison II','Long Fuse II',"Arakaali's Lust"]},
      {s:'Vine Arrow',set:'I',sup:['Prolonged Duration II','Deliberation','Swift Affliction II','Magnified Area II','Stoicism II']},
      {s:'Plague Bearer',set:'I',sup:['Astral Projection',"Tacati's Ire","Vorana's Siege",'Deadly Poison II','Exploit Weakness']},
      {s:'Despair',set:'II',sup:['Cursed Ground','Heightened Curse','Magnified Area II'],isNew:'Replaces Gas Arrow',tip:'Cast it yourself on bosses.'},
      {s:'Herald of Plague',sup:['Chaos Mastery']},
      {s:'Wind Dancer',sup:['Maim','Blinding Potency','Life Leech III']},
      {s:'Ghost Dance',sup:['Cooldown Recovery II','Her Declaration']},
      {s:'Into the Breach',sup:['Harmonic Remnants II','Remnant Potency','Abundant Remnants II',"Khatal's Rejuvenation",'Remnant Resonance']},
      {s:'Archon of Chayula',sup:['Prolonged Duration II','Magnified Area II','Withering Touch','Corrosion',"Uul-Netol's Embrace"]},
      {s:'Shroud',set:'II',sup:['Rapid Attacks II','Conceal','Beguiling Shades','Rage III']}
    ]
  },
  spirit:{camp:'Herald of Plague → Plague Bearer → Wind Dancer → Blasphemy. Blasphemy needs 60, the others 30, so add as Spirit allows.',map:'Herald → Plague Bearer → Wind Dancer → Ghost Dance. Amulet and body need Spirit.',max:'Add Her Declaration only when Spirit allows.'},
  // Ascendancy rows: order, where, what to take, why.
  asc:[
    ['1st','Trial of the Sekhemas, Act 2','Skill Speed → Waking Dream','Grants Into the Breach.'],
    ['2nd','Trial of Chaos, Act 3','Skill Speed → Lucid Dreaming: Choice of Power','Stronger remnants, all flames purple.'],
    ['3rd','Level 60+ trial','Chaos Resistance → Chayula’s Gift','Chaos res doubled, +10% max.'],
    ['4th','Level 75+ trial','Chaos Damage → Archon of Chayula','Kill Tul and Esh in the Breach questline first.']
  ],
  // Side notes and their sources. They add to the text above without changing it.
  stageNotes:{
    map:{text:'Blasphemy and Despair come out here: only 9 skill gems fit, and Despair needs a lot of Intelligence. Despair returns at 90, in place of Gas Arrow.',
      source:['https://conquestcapped.com/guides/path-of-exile-2/poisonburst-chayula-build/','Conquest Capped guide']}
  },
  ascNotes:{
    3:{text:'To unlock Archon, also offer the Breachlord Sac in The Dreamer’s chamber (Monastery of the Keepers), then talk to The Dreamer.',
      source:['https://conquestcapped.com/guides/path-of-exile-2/archon-of-chayula/','Archon unlock steps']}
  },
  mastery:'Use weapon set I for everything except Shroud and Despair (set II dagger).',
  anoint:'Amulet anoint: Infused Edge from level 65, Dominion from level 90.',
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
      'Bosses':[['Gas Arrow','under the boss'],['Archon','when full'],['Vine Arrow ×2'],['Toxic Growth'],['Poisonburst'],['Toxic Growth'],['Plague Bearer']],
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
      'Weapon (bow)':['~200% phys','High crit','+ projectile levels'],'Amulet':['Absent Amulet with Eternal Rage: Tacati’s Ire needs Rage','+3 projectile levels','Spirit'],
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
  targets:['Fire, cold, lightning at 75%','Chaos res is easy with Chayula’s Gift','Defence is evasion + energy shield + deflection','Upgrade energy shield before damage if you die'],
  why:[
    {text:'Tier S in the averaged launch tier lists.',source:['https://www.pacestat.com/poe2','PaceStat, 22 Dec']},
    {text:'You use its main skill from level 1.',source:['https://poe2source.com/build-guides/poisonburst-arrow-acolyte-of-chayula','Monk guide']},
    {text:'Cheap: about 6 Exalted for starter gear and 6 Divine for endgame gear.',source:['https://conquestcapped.com/guides/path-of-exile-2/poisonburst-chayula-build/','Monk guide, 16 Dec']},
    {text:'Against it: few play it. Only 767 of 16,933 Acolytes of Chayula at level 90 and up use Poisonburst.',source:['https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Acolyte+of+Chayula','poe.ninja, 25 Dec']}
  ],
  sources:[
    ['https://maxroll.gg/poe2/build-guides/poisonburst-arrow-acolyte-of-chayula-build-guide','Maxroll guide'],
    ['https://maxroll.gg/poe2/planner/w675g80h','Maxroll planner'],
    ['https://www.poebuilds.cc/poe2/build/rN4c5sxbO0g','Mapping setup with hand-cast Despair, 14 Dec'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua','Gem data: Path of Building, patch 1.0.1']
  ],
  // Shorter names the rotations use for some skills.
  shortNames:{'Poisonburst Arrow':'Poisonburst','Archon of Chayula':'Archon'},
  // Build steps shown under each act of the campaign checklist.
  milestones:{
    act1:['Start: Poisonburst Arrow','Lv 14 Toxic Growth, lv 16 Splinterheart'],
    act2:['Lv 22 Gas Arrow, lv 26 Herald of Plague','Ascend: Waking Dream'],
    act3:['Lv 31 Despair','Ascend: Lucid Dreaming'],
    act4:['Keep bow current'],
    act5:['Fix resistances before Act 6'],
    act6:['3rd Ascendancy: Chayula’s Gift','Switch to the mapping tree'],
    maps:['Do Breach early: Archon needs Tul + Esh'],
  },
  fightNote:'Arrow skills sit on set I, Shroud on set II daggers. The game swaps for you.',
  weaponNote:'For poison, count physical and chaos damage only. Hit size matters more than speed on bosses.',
  // Attribute calculator. bases: [label with level requirement, Strength, Dexterity].
  attributes:{
    title:'Can I equip this bow?', note:'Bows only need Dexterity (Greatbow also Strength).',
    multiplier:1, reductions:[],
    bases:[['Recurve Bow (16)',0,31],['Dualstring Bow (28)',0,52],['Zealot Bow (39)',0,70],['Tribal Bow (50)',0,89],['Heavy Bow (61)',0,108],['Guardian Bow (77)',0,163],['Obliterator Bow (78)',0,163]]
  }
};
