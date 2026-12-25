import type { Build } from '../../lib/types.ts';

// Sources: POEGuy's leveling guide and passive planner on PoE Vault, Path of Building 2 game data, patch 1.0.1.
// Only Act 1 is written so far (see readyTo). The passive order already runs to level 51.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.
export const druid: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id:'druid', slug:'sunder-totem-shaman', classId:'druid', ascendancyId:'shaman', color:'#84c77b',
  cls:'Druid', ascendancy:'Shaman', name:'Sunder Totem', pick:false, readyTo:15,
  facts:[['Weapon','Staff, then mace + sceptre at 52'],['Damage','Plants, then physical slams'],['Main skill','Sunder totem'],['Difficulty','Easy'],['Core unique','None']],
  planner:'https://www.poe-vault.com/poe2/tools/passive-tree?protocol=1&uid=PVC_UNH1xprs',
  guide:'https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide',
  // Level ranges that switch skills, gear and rotations. The later ones are added with their acts.
  stages:[
    {id:'start',from:1, to:13, name:'Sceptre and mace'},
    {id:'staff',from:14,to:100,name:'Staff'}
  ],
  skills:{
    'Entangle':{t:1,lv:1,attr:'',role:'Main attack',what:'Crawling roots. Vines grab and slow.'},
    'Contagion':{t:1,lv:1,attr:'',role:'Packs',what:'Chaos damage that spreads when its target dies.'},
    'Mace Strike':{t:0,lv:0,attr:'',role:'Single target',what:'Basic mace hit. Needs no gem.'},
    'Skeletal Warrior':{t:0,lv:0,attr:'',role:'Bodyguard',what:'Skeletons that draw enemies. Comes with the sceptre.'},
    'Ravenous Swarm':{t:4,lv:10,attr:'21 Int',role:'Spirit buff',what:'Insects that poison and break armour.'},
    'Bonestorm':{t:5,lv:14,attr:'28 Int',role:'Single target',what:'Hold to gather spikes, let go to fire.'}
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
    ]
  },
  spirit:{
    start:'Ravenous Swarm after the King in the Mists (30 Spirit). The sceptre’s own Spirit feeds your skeletons.',
    staff:'Ravenous Swarm (30 Spirit from the King in the Mists).'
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
    }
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
    }}
  },
  asc:[
    ['1st','Trial of the Sekhemas, Act 2','Flask Recovery → Sacred Flow','+40 Spirit per empty charm slot'],
    ['2nd','Trial of Chaos, Act 3','Elemental Resistances → Reactive Growth','Adapts to elemental hits'],
    ['3rd','Trial of the Sekhemas, level 60+','Elemental Resistances → Avatar of Evolution','Stronger adaptations'],
    ['4th','Trial of the Sekhemas, level 75+','Defences → Wisdom of the Maji','Runes give their bonded bonuses']
  ],
  mastery:'', anoint:'',
  // Act 1 needs none.
  uniques:[],
  targets:['Fire, cold, lightning at 75% before maps'],
  sources:[
    ['https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide','Leveling guide by POEGuy, 17 Dec'],
    ['https://www.poe-vault.com/poe2/tools/passive-tree?protocol=1&uid=PVC_UNH1xprs','Its passive planner'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua','Gem data: Path of Building, patch 1.0.1']
  ],
  // Build steps shown under each act of the campaign checklist.
  milestones:{
    act1:['Start: Entangle and Contagion','Lv 14: staff and Bonestorm'],
    act2:[],act3:[],act4:[],act5:[],act6:[],maps:[]
  },
  why:[
    {text:'The biggest Shaman group on the ladder plays it: 659 of 2,139. That shows it is popular, not that it is the strongest.',source:['https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Shaman','poe.ninja, 25 Dec']},
    {text:'Shaman is rated A for starting a league, above Oracle, the other Druid ascendancy compared.',source:['https://maxroll.gg/poe2/tierlists/league-starter-ascendancy-tier-list','Maxroll tier list, 21 Dec']},
    {text:'Its guide is written for new players.',source:['https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide','Leveling guide, 17 Dec']},
    {text:'Against it: Maxroll rates an Entangle Oracle above its own Shaman builds, and has no guide for this one.',source:['https://maxroll.gg/poe2/tierlists/league-starter-ascendancy-tier-list','Maxroll tier list, 21 Dec']}
  ],
  fightNote:'Mace Strike swaps to set II by itself. Untick set II on Entangle and Contagion in the skill panel. The order of buttons is worked out from the guide, not tested.',
  weaponNote:'Only for your two-handed mace. Pick a sceptre, focus or staff by its spell damage.',
  // Attribute calculator. bases: [label with level requirement, Strength, Dexterity, Intelligence].
  attributes:{
    title:'Can I use this yet?', note:'Bonestorm needs more Intelligence than the tree gives by level 14. Wear a Lapis Amulet.',
    multiplier:1, reductions:[],
    bases:[['Oak Greathammer (1)',11,0,0],['Antler Focus (10)',0,0,17],['Ravenous Swarm gem (10)',0,0,21],['Bonestorm gem (14)',0,0,28]]
  }
};
