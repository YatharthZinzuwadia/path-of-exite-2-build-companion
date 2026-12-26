import type { Build } from '../../lib/types.ts';

// Sources: Maxroll planner jr1ndh02, Path of Building 2 game data, patch 1.0.1.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.
export const duel: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id:'duel', slug:'eviscerate-master-at-arms', classId:'duelist', ascendancyId:'master-at-arms', color:'#e6a552',
  cls:'Duelist', ascendancy:'Master at Arms', name:'Eviscerate', pick:true,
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
  // Side notes and their sources. They add to the text above without changing it.
  stageNotes:{
    swap:{text:'You can cut Sandblast from level 52 (Uncut gem 13). This setup adds it at 65.',
      source:['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Skills/act_str.lua#L27424','Gem data']}
  },
  rotNotes:{
    swap:{text:'No Greentusks? Parry a hit with your buckler before Engage, or it gives no Frenzy Charge. Greentusks do this for you.',
      source:['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Uniques/sword.lua#L43-L54','Greentusk stats']}
  },
  mastery:'Manifold Master free masteries: set I Ruin, set II Determination, set III Pinpoint.',
  anoint:'Amulet anoint, one at a time: Frenetic first, Fervour when you can pay for it.',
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
  targets:['Fire, cold, lightning at 75%','Chaos res at 0+ early, higher later','Top ladder players run about 2,500–4,000 life','Keep an instant life flask'],
  why:[
    {text:'By far the most played build here at level 90 and up: 22,943 characters. That is a sign of power, not proof.',source:['https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Master+at+Arms&skills=Eviscerate','poe.ninja, 25 Dec']},
    {text:'Against it: the averaged launch tier lists put it at B, below the Monk.',source:['https://www.pacestat.com/poe2','PaceStat, 22 Dec']},
    {text:'Against it: Eviscerate only comes at level 41, and its gear costs more than the Monk’s.',source:['https://conquestcapped.com/guides/path-of-exile-2/eviscerate-master-at-arms-build/','Duelist guide, 16 Dec']}
  ],
  sources:[
    ['https://maxroll.gg/poe2/build-guides/eviscerate-master-at-arms-build-guide','Maxroll guide'],
    ['https://maxroll.gg/poe2/planner/jr1ndh02','Maxroll planner'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua','Gem data: Path of Building, patch 1.0.1']
  ],
  // Shorter names the rotations use for some skills.
  shortNames:{'Infernal Cry':'Cry'},
  // Build steps shown under each act of the campaign checklist.
  milestones:{
    act1:['Start: Bloodied Blade + Charged Slash','Lv 6 Infernal Cry, lv 10 Herald of Ash'],
    act2:['Lv 22 Skewer','Ascend: Manifold Master'],
    act3:['Lv 41: THE SWAP to Eviscerate','Ascend: Pit Fighter'],
    act4:['Tree moves to the endgame branch'],
    act5:['Lv 52 Sandblast'],
    act6:['Lv ~63 Giant’s Blood, only when attributes fit','3rd Ascendancy: Abundance'],
    maps:['Arbiter of Ash first, then Divinity'],
  },
  // Shown on the level 41 refund card.
  respecNote:{level:41, text:'Have both Greentusks (or a sword + buckler) before you refund.'},
  // Warnings shown when the Tree tab reaches a node with this name.
  nodeWarnings:{"Giant's Blood":'Only click this once your Str and Dex cover both swords. Until then spend the point on the next one.'},
  fightNote:'Assign each skill to its weapon set in the skill panel. The game swaps for you.',
  weaponNote:'Add all damage lines on the weapon. Crit and +skill levels are extra, so keep a +levels sword if the gap is small.',
  // Attribute calculator. bases: [label with level requirement, Strength, Dexterity].
  attributes:{
    title:'Can I take Giant’s Blood yet?', note:'Giant’s Blood triples weapon requirements and halves life from Strength.',
    multiplier:3, reductions:[['Manifold Master (20%)',0.2],['+ Vaal choice (50%)',0.5]],
    bases:[['Bastard Sword (5)',9,8],['Ritual Sword (23)',29,21],['Flourished Longsword (33)',39,29],['Claymore (51)',59,42],['Dread Longsword (61)',75,53],['Flamberge (71)',87,62],['Greatsword (73)',114,41],['Khanda (77)',100,71],['Balanced Longsword (79)',104,74]]
  }
};
