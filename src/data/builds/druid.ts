import type { Build, Note } from '../../lib/types.ts';

// Sources: POEGuy's leveling guide and passive planner on PoE Vault, Path of Building 2 game data, patch 1.0.1.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.

// Worked out from the planner, so the Skills tab says so.
const SOCKET_NOTE: Note = {text:'The skill inside a totem gem fills one socket. This comes from the guide’s planner; no source states it in words.',source:['https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide','Druid leveling guide, 17 Dec']};
// Mapping gems. Giant’s Blood adds one more.
const MAPPING: Build['loadout'][string] = [
  {s:'Ancestral Warrior Totem',inside:'Sunder',sup:['Heavy Swing','Font of Mana','Brutality II','Heft'],isNew:'CHANGED',tip:'Put Sunder inside.'},
  {s:'Sunder',sup:[],tip:'Goes inside Ancestral Warrior Totem.'},
  {s:'Thunderstorm',sup:['Rapid Casting II','Prolonged Duration II','Magnified Area II'],isNew:'NEW',tip:'Leave it at gem level 5.'},
  {s:'Armour Breaker',sup:['Ancestral Call II',"Uruk's Smelting",'Rapid Attacks II','Break Posture'],isNew:'CHANGED'},
  {s:'Leap Slam',sup:['Holy Descent','Rapid Attacks II'],isNew:'CHANGED'},
  {s:'Ravenous Swarm',sup:['Corrosion','Escalating Poison']}
];
const MAP_FIGHTS: Build['rot'][string] = {
  Packs:[['Ancestral Warrior Totem','place two, ahead of you'],['Leap Slam','stay near them']],
  Rares:[['Ancestral Warrior Totem','place two'],['Thunderstorm','on the totems']],
  Bosses:[['Ancestral Warrior Totem','place two'],['Armour Breaker'],['Thunderstorm','on the totems'],['Ancestral Warrior Totem','again when they fall']],
  Danger:[['Leap Slam','away'],['Dodge roll']]
};
const MAP_GEAR: Record<string, string[]> = {
  'Shrine Sceptre':['Purity for your lowest resistance','Spirit','Rune of Liberation'],
  'Body armour':['Armour','Spirit','Resistances'],'Helmet':['Life','Armour','Resistances','Strength'],
  'Gloves':['+2 Level of all Melee Skills','Life','Strength','Resistances'],'Boots':['35% movement speed','Life','Strength','Resistances'],
  'Rings ×2':['Life','Physical damage to attacks','Resistances','Strength'],'Belt':['Armour','Life','Resistances','2 charm slots'],
  'Jewels (Ruby)':['Attack, totem or physical damage','Maximum Rage'],'Charms':['None. Every empty slot gives 40 Spirit'],
  'Flasks':['Ultimate Life','Ultimate Mana']
};

// Both spell totem stages press the same buttons.
const TOTEMS: Build['rot'][string] = {
  Packs:[['Spell Totem','place two'],['Thunderstorm']],
  Rares:[['Spell Totem','place two'],['Thunderstorm'],['Thrashing Vines']],
  Bosses:[['Spell Totem','place two'],['Thunderstorm'],['Thrashing Vines'],['Bonestorm','hold, then let go']],
  Danger:[['Dodge roll','the totems keep casting']]
};

export const druid: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id:'druid', slug:'sunder-totem-shaman', classId:'druid', ascendancyId:'shaman', color:'#84c77b',
  cls:'Druid', ascendancy:'Shaman', name:'Sunder Totem', pick:false,
  facts:[['Weapon','Staff, then mace + sceptre at 52'],['Damage','Plants, then physical slams'],['Main skill','Sunder totem'],['Difficulty','Easy'],['Core unique','None']],
  planner:'https://www.poe-vault.com/poe2/tools/passive-tree?protocol=1&uid=PVC_UNH1xprs',
  guide:'https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide',
  // Level ranges that switch skills, gear and rotations.
  stages:[
    {id:'start',from:1, to:13, name:'Sceptre and mace'},
    {id:'staff',from:14,to:15, name:'Staff'},
    {id:'storm',from:16,to:33, name:'Staff and storm'},
    {id:'totem',from:34,to:44, name:'Spell totems'},
    {id:'late', from:45,to:51, name:'Spell totems, Act 4'},
    {id:'swap', from:52,to:64, name:'Sunder totems'},
    {id:'map',  from:65,to:89, name:'Mapping'},
    {id:'max',  from:90,to:100,name:'Giant’s Blood'}
  ],
  skills:{
    'Entangle':{t:1,lv:1,attr:'',role:'Main attack',what:'Crawling roots. Vines grab and slow.'},
    'Contagion':{t:1,lv:1,attr:'',role:'Packs',what:'Chaos damage that spreads when its target dies.'},
    'Mace Strike':{t:0,lv:0,attr:'',role:'Single target',what:'Basic mace hit. Needs no gem.'},
    'Skeletal Warrior':{t:0,lv:0,attr:'',role:'Bodyguard',what:'Skeletons that draw enemies. Comes with the sceptre.'},
    'Ravenous Swarm':{t:4,lv:10,attr:'21 Int',role:'Spirit buff',what:'Insects that poison and break armour.'},
    'Bonestorm':{t:5,lv:14,attr:'28 Int',role:'Single target',what:'Hold to gather spikes, let go to fire.'},
    'Thunderstorm':{t:5,lv:14,attr:'17 Str · 17 Int',role:'Packs',what:'Shocking storm that overgrows plants.'},
    'Spell Totem':{t:7,lv:22,attr:'24 Str · 24 Int',role:'Main attack',what:'Totem that casts Entangle for you.'},
    'Thrashing Vines':{t:9,lv:31,attr:'32 Str · 32 Int',role:'Bosses',what:'Huge vines crash down.'},
    'Ancestral Warrior Totem':{t:13,lv:52,attr:'92 Str',role:'Main attack',what:'Totem whose warriors slam for you.'},
    'Sunder':{t:9,lv:31,attr:'82 Str for a level 12 gem',role:'Inside the totem',what:'Fissure with shockwaves.'},
    'Leap Slam':{t:7,lv:22,attr:'41 Str',role:'Movement',what:'Jump to a spot and slam.'},
    'Armour Breaker':{t:3,lv:6,attr:'14 Str',role:'Boss opener',what:'Breaks a boss’s armour.'},
    'Berserk':{t:14,lv:58,attr:'103 Str',role:'Rage buff',what:'Makes your Rage stronger. You lose life while Rage does not drop.'}
  },
  // Gems per stage; set = weapon set, sup = supports in socket order.
  loadout:{
    start:[
      {s:'Entangle',set:'I',sup:['Controlled Destruction','Unleash']},
      {s:'Contagion',set:'I',sup:['Magnified Area I']},
      {s:'Mace Strike',set:'II',sup:['Rage I','Rapid Attacks I']},
      {s:'Skeletal Warrior',set:'I',sup:[],tip:'Raise the skeleton count in the skill panel.'},
      {s:'Ravenous Swarm',sup:['Corrosion'],tip:'Its gem comes from the King in the Mists.'}
    ],
    staff:[
      {s:'Entangle',sup:['Controlled Destruction','Unleash']},
      {s:'Contagion',sup:['Magnified Area I']},
      {s:'Bonestorm',sup:['Burgeon I','Controlled Destruction'],isNew:'NEW',tip:'Replaces Mace Strike.'},
      {s:'Ravenous Swarm',sup:['Corrosion'],tip:'Its gem comes from the King in the Mists.'}
    ],
    storm:[
      {s:'Entangle',sup:['Controlled Destruction','Accelerated Growth']},
      {s:'Thunderstorm',sup:['Living Lightning I','Rapid Casting I'],isNew:'NEW',tip:'Replaces Contagion.'},
      {s:'Bonestorm',sup:['Burgeon I','Controlled Destruction','Considered Casting']},
      {s:'Ravenous Swarm',sup:['Corrosion','Escalating Poison'],tip:'Never raise it past gem level 6.'}
    ],
    totem:[
      {s:'Spell Totem',inside:'Entangle',sup:['Urgent Totems II','Controlled Destruction'],isNew:'NEW',tip:'Put Entangle inside.'},
      {s:'Entangle',sup:[],tip:'Goes inside Spell Totem.'},
      {s:'Thunderstorm',sup:['Living Lightning I','Rapid Casting I']},
      {s:'Bonestorm',sup:['Burgeon I','Controlled Destruction','Considered Casting']},
      {s:'Thrashing Vines',sup:['Controlled Destruction','Concentrated Area','Prolonged Duration II'],isNew:'NEW'},
      {s:'Ravenous Swarm',sup:['Corrosion','Escalating Poison'],tip:'Off until you kill Ignagduk (+30 Spirit), then on again.'}
    ],
    late:[
      {s:'Spell Totem',inside:'Entangle',sup:['Urgent Totems II','Controlled Destruction'],tip:'Put Entangle inside.'},
      {s:'Entangle',sup:[],tip:'Goes inside Spell Totem.'},
      {s:'Thunderstorm',sup:['Living Lightning I','Rapid Casting I','Magnified Area II']},
      {s:'Bonestorm',sup:['Burgeon II','Controlled Destruction','Considered Casting']},
      {s:'Thrashing Vines',sup:['Controlled Destruction','Concentrated Area','Prolonged Duration II']},
      {s:'Ravenous Swarm',sup:['Corrosion','Escalating Poison']}
    ],
    swap:[
      {s:'Ancestral Warrior Totem',inside:'Sunder',sup:['Heavy Swing','Efficiency II','Brutality II'],isNew:'NEW',tip:'Put Sunder inside.'},
      {s:'Sunder',sup:[],isNew:'NEW',tip:'Goes inside Ancestral Warrior Totem.'},
      {s:'Leap Slam',sup:['Holy Descent'],isNew:'NEW',tip:'Its support comes in Act 5.'},
      {s:'Armour Breaker',sup:[],isNew:'NEW'},
      {s:'Ravenous Swarm',sup:['Corrosion','Escalating Poison']}
    ],
    map:MAPPING,
    max:[...MAPPING.map(slot=>({...slot,isNew:undefined})),{s:'Berserk',sup:['Vitality I'],isNew:'NEW'}]
  },
  spirit:{
    start:'Ravenous Swarm after the King in the Mists (30 Spirit). The sceptre’s own Spirit feeds your skeletons.',
    staff:'Ravenous Swarm (30 Spirit from the King in the Mists).',
    storm:'Ravenous Swarm (30 Spirit from the King in the Mists).',
    totem:'Remove every charm. 3 empty charm slots give 120 Spirit. With 30 from the King in the Mists that is two totems.',
    late:'Keep every charm slot empty. Two totems and Ravenous Swarm.',
    swap:'Two totems reserve 75 Spirit each. Every empty charm slot gives 40, the sceptre 100.',
    map:'Two totems reserve 75 Spirit each. Keep every charm slot empty: 40 Spirit each. The sceptre gives 100.',
    max:'Two totems, then Berserk with Vitality I (50 Spirit). Keep every charm slot empty.'
  },
  // Each step: [button, hint].
  rot:{
    start:{
      Packs:[['Contagion','on one enemy'],['Entangle','through the pack']],
      Rares:[['Entangle'],['Mace Strike','while they are slowed']],
      Bosses:[['Entangle'],['Mace Strike'],['Entangle','again when the vines end']],
      Danger:[['Dodge roll'],['Skeletons','keep them in front']]
    },
    staff:{
      Packs:[['Contagion','on one enemy'],['Entangle','through the pack']],
      Rares:[['Entangle'],['Bonestorm','hold, then let go']],
      Bosses:[['Entangle'],['Bonestorm','hold, then let go'],['Entangle','again when the vines end']],
      Danger:[['Dodge roll']]
    },
    storm:{
      Packs:[['Entangle','through the pack'],['Thunderstorm','on the vines']],
      Rares:[['Entangle'],['Thunderstorm'],['Bonestorm','hold, then let go']],
      Bosses:[['Entangle'],['Thunderstorm'],['Bonestorm','hold, then let go']],
      Danger:[['Dodge roll']]
    },
    totem:TOTEMS,
    late:TOTEMS,
    swap:{
      Packs:[['Ancestral Warrior Totem','place two'],['Leap Slam','to move on']],
      Rares:[['Ancestral Warrior Totem','place two']],
      Bosses:[['Ancestral Warrior Totem','place two'],['Armour Breaker'],['Ancestral Warrior Totem','again when they end']],
      Danger:[['Leap Slam','away'],['Dodge roll']]
    },
    map:MAP_FIGHTS,
    max:MAP_FIGHTS
  },
  gear:{
    start:{note:'Sceptre and focus in set I, two-handed mace in set II.',slots:{
      'Sceptre':['Rattling Sceptre','Higher Skeletal Warrior level'],'Focus':['Spell damage'],
      'Set II: two-handed mace':['Highest physical damage'],'Boots':['Movement speed'],
      'Body, helmet, gloves':['Life','Resistances'],'Rings ×2':['Resistances','Life','Mana'],
      'Amulet':['Life','Intelligence'],'Charm':['Sapphire Charm for Count Geonor'],'Flasks':['Life','Mana']
    }},
    staff:{note:'A staff replaces sceptre, focus and mace.',slots:{
      'Weapon (staff)':['% spell damage','+ spell skill levels','Cast speed','2 Lesser Iron Runes'],
      'Boots':['Movement speed'],'Amulet':['Intelligence','Life'],'Rings ×2':['Resistances','Life','Mana'],
      'Body, helmet, gloves':['Life','Resistances','Mana'],'Charm':['Sapphire Charm for Count Geonor'],'Flasks':['Life','Mana']
    }},
    storm:{note:'Upgrade the staff before Jamanra. No resistance below 0.',slots:{
      'Weapon (staff)':['+ levels of all spell or physical spell skills','% spell damage','Cast speed'],
      'Boots':['Movement speed'],'Belt':['2 charm slots, for Act 3','Life','Resistances'],
      'Amulet':['Intelligence','Life'],'Rings ×2':['Resistances','Life','Mana'],'Body, helmet, gloves':['Life','Resistances','Mana']
    }},
    totem:{note:'Leave all 3 charm slots empty. Totems use a lot of mana.',slots:{
      'Weapon (staff)':['+ levels of all spell or physical spell skills','% spell damage','Cast speed'],
      'Boots':['Movement speed'],'Belt':['2 charm slots','Life','Resistances'],
      'Amulet':['Strength, for Thrashing Vines','Mana','Life'],'Rings ×2':['Mana','Mana regeneration','Resistances'],'Body, helmet, gloves':['Life','Resistances','Mana']
    }},
    late:{note:'Collect these for level 52. Until then keep your staff.',slots:{
      'One-handed mace':['High physical damage'],'Shrine Sceptre':['Purity for your lowest resistance','Spirit','Mana'],
      'Gloves':['+ to Level of all Melee Skills','Life','Strength'],'Amulet':['+ to Level of all Melee Skills','Life','Spirit'],
      'Belt':['2 charm slots','Life','Resistances']
    }},
    swap:{note:'Leave all charm slots empty. Maximum mana and mana regeneration help everywhere.',slots:{
      'Weapon (one-handed mace)':['Highest physical damage','+ melee skill levels'],
      'Shrine Sceptre':['Purity for your lowest resistance','Spirit','Mana'],
      'Gloves':['+ to Level of all Melee Skills','Life','Strength','Resistances'],'Amulet':['+ to Level of all Melee Skills','Life','Spirit'],
      'Rings ×2':['Physical damage to attacks','Life','Resistances'],'Boots':['Movement speed','Life','Resistances'],
      'Body, helmet':['Armour, not energy shield','Life','Resistances'],'Belt':['2 charm slots','Life','Resistances']
    }},
    map:{note:'Buy the one-handed mace first: it carries your damage. Armour bases only.',slots:{
      'Weapon (one-handed mace)':['Highest physical damage','+ melee skill levels','Perfect Iron Rune'],
      'Amulet':['+3 melee skill levels','Life','Spirit','Anoint Bestial Rage'],...MAP_GEAR
    }},
    max:{note:'Take the Strength points and Giant’s Blood first, then swap the mace. It needs 324 Strength and the tree gives 262, so wear 62 or more.',slots:{
      'Weapon (two-handed mace)':['The Hammer of Faith','Or a rare Giant Maul with the highest physical damage'],
      'Amulet':['+3 melee skill levels','Strength','Life','Spirit','Anoint Efficient Inscriptions'],...MAP_GEAR
    }}
  },
  asc:[
    ['1st','Trial of the Sekhemas, Act 2','Flask Recovery → Sacred Flow','+40 Spirit per empty charm slot'],
    ['2nd','Trial of Chaos, Act 3','Elemental Resistances → Reactive Growth','Adapts to elemental hits'],
    ['3rd','Trial of the Sekhemas, level 60+','Elemental Resistances → Avatar of Evolution','Stronger adaptations'],
    ['4th','Trial of the Sekhemas, level 75+','Defences → Wisdom of the Maji','Runes give their bonded bonuses']
  ],
  mastery:'', anoint:'Amulet anoint: Bestial Rage from level 65, Efficient Inscriptions from level 90.',
  // Rows: item, base, required level, when to get it, importance, cheaper option.
  uniques:[
    ['The Hammer of Faith','Giant Maul',61,'Level 90','Strong','Rare Giant Maul with high physical damage'],
    ['Heart of the Well','Diamond','—','Far endgame','Optional','Rare Ruby'],
    ['Mageblood','Utility Belt',55,'Far endgame','Luxury','Rare armour, life and resistance belt']
  ],
  targets:['Fire, cold, lightning at 75% before maps','Chaos resistance about 60% is enough','Armour is your defence: stack it','Keep every charm slot empty'],
  sources:[
    ['https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide','Leveling guide by POEGuy, 17 Dec'],
    ['https://www.poe-vault.com/poe2/tools/passive-tree?protocol=1&uid=PVC_UNH1xprs','Its passive planner to level 51'],
    ['https://www.poe-vault.com/poe2/tools/passive-tree?protocol=1&uid=tlEaI5LbF55Z','Its level 52 tree'],
    ['https://www.poe-vault.com/poe2/druid/shaman/rage-totems-build-guide','Endgame guide by POEGuy, 20 Dec'],
    ['https://www.arpgcentral.com/poeguy-path-of-exile-2-ancestral-warrior-totem-shaman/','Write-up of the build, 23 Dec'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua','Gem data: Path of Building, patch 1.0.1']
  ],
  // Build steps shown under each act of the campaign checklist.
  milestones:{
    act1:['Start: Entangle and Contagion','Lv 14: staff and Bonestorm'],
    act2:['Thunderstorm replaces Contagion','Ascend: Sacred Flow'],
    act3:['Lv 34 Ancestral Bond: switch to spell totems, no charms','Ascend: Reactive Growth'],
    act4:['Save the swap gems, the Greater Jeweller’s Orb and 45,000 gold','Lv 52, before Tavakai: swap to Sunder totems'],
    act5:['Charm slots stay empty','Lv 58: the gem from Elwynian raises Sunder'],
    act6:['3rd Ascendancy: Avatar of Evolution (lv 60+)'],
    maps:['Lv 65: change the tree, buy a Perfect Jeweller’s Orb','Lv 75+: 4th Ascendancy, Wisdom of the Maji','Lv 90: Giant’s Blood and a two-handed mace']
  },
  stageNotes:Object.fromEntries(['totem','late','swap','map','max'].map(id=>[id,SOCKET_NOTE])),
  respecNote:{level:52,text:'Have the mace, sceptre, gems and 45,000 gold ready before you refund. The swap takes two refunds.'},
  nodeWarnings:{'Ancestral Bond':'Switch to spell totems now: see the Skills tab. Take every charm off first.'},
  why:[
    {text:'The biggest Shaman group on the ladder plays it: 659 of 2,139. That shows it is popular, not that it is the strongest.',source:['https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Shaman','poe.ninja, 25 Dec']},
    {text:'Shaman is rated A for starting a league, above Oracle, the other Druid ascendancy compared.',source:['https://maxroll.gg/poe2/tierlists/league-starter-ascendancy-tier-list','Maxroll tier list, 21 Dec']},
    {text:'Its guide is written for new players.',source:['https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide','Leveling guide, 17 Dec']},
    {text:'Against it: Maxroll rates an Entangle Oracle above its own Shaman builds, and has no guide for this one.',source:['https://maxroll.gg/poe2/tierlists/league-starter-ascendancy-tier-list','Maxroll tier list, 21 Dec']},
    {text:'No 1.0 source shows it beating the hardest version of an endgame boss.',source:['https://www.poe-vault.com/poe2/druid/shaman/rage-totems-build-guide','Endgame guide, 20 Dec']}
  ],
  fightNote:'Before level 14, Mace Strike swaps to set II by itself: untick set II on Entangle and Contagion in the skill panel. From level 52 the totems do the damage: stay near them. In maps, cast Thunderstorm on top of them to make them stronger. The order of buttons is worked out from the guide, not tested.',
  weaponNote:'Only for maces. Pick a sceptre, focus or staff by its spell damage.',
  // Attribute calculator. bases: [label with level requirement, Strength, Dexterity, Intelligence].
  attributes:{
    title:'Can I use this yet?', note:'Bonestorm: wear a Lapis Amulet, the tree gives too little Intelligence by level 14. Thrashing Vines: wear an Amber Amulet.',
    multiplier:1, reductions:[],
    bases:[['Oak Greathammer (1)',11,0,0],['Antler Focus (10)',0,0,17],['Ravenous Swarm gem (10)',0,0,21],['Bonestorm gem (14)',0,0,28],['Thrashing Vines gem (31)',32,0,32],['Shrine Sceptre (26)',17,0,38],
      ['Jade Club (49)',87,0,0],['Ancestral Warrior Totem gem (52)',92,0,0],['Lumen Mace (54)',96,0,0],['Execratus Hammer (57)',101,0,0],['Torment Club (61)',108,0,0],
      ['Flanged Mace (67)',134,0,0],['Fortified Hammer (79)',163,0,0],['Giant Maul with Giant’s Blood (61)',324,0,0]]
  }
};
