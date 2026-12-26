import type { Act } from '../lib/types.ts';

// Campaign checklist, the same for every class. wp = weapon set points, sp = spirit, fire/cold/light = resist %.
// Items are [saved id, task, reward text, reward values]. Keep ids stable or ticks are lost.
export const ACTS: Act[] = [
 {id:'act1',name:'Act 1',lv:[1,15],hub:'Clearfell Encampment',boss:'Count Geonor',items:[
   ['a1a','Finding the Forge','Unlocks Salvage Bench',{}],
   ['a1b','Beira of the Rotten Pack (Clearfell)','+10% cold res',{cold:10}],
   ['a1c','The Crowbell (Hunting Grounds)','2 weapon set points',{wp:2}],
   ['a1d','King in the Mists (Freythorn)','+30 Spirit: right-click the skull',{sp:30}],
   ['a1e','Una’s Lute (Ogham Farmlands)','2 weapon set points',{wp:2}],
   ['a1f','Candlemass (Ogham Manor)','Extra life',{}],
   ['a1g','Forged in Blood (Mausoleum)','League reforging bench',{}]]},
 {id:'act2',name:'Act 2',lv:[16,31],hub:'Ardura Caravan',boss:'Jamanra',items:[
   ['a2a','Kabala, Constrictor Queen (Keth)','2 weapon set points',{wp:2}],
   ['a2b','Clan Relics (altar, Valley of Titans)','+1 charm slot',{}],
   ['a2c','Final Letter (Deshar → Shambrin)','2 weapon set points',{wp:2}],
   ['a2d','Garukhan shrine (Spires of Deshar)','+10% lightning res',{light:10}],
   ['a2e','Trial of the Sekhemas','1st Ascendancy',{}]]},
 {id:'act3',name:'Act 3',lv:[32,44],hub:'Ziggurat Encampment',boss:'Doryani',items:[
   ['a3a','Mighty Silverfist (Jungle Ruins)','2 weapon set points',{wp:2}],
   ['a3b','Venom Draught (give venom to Servi)','Pick stun threshold',{}],
   ['a3c','Blackjaw (Jiquani’s Machinarium)','+10% fire res',{fire:10}],
   ['a3d','Ignagduk (Azak Bog)','+30 Spirit',{sp:30}],
   ['a3e','Blood Sacrifice (Aggorat)','2 weapon set points',{wp:2}],
   ['a3f','Trial of Chaos (from Xyclucian)','2nd Ascendancy',{}]]},
 {id:'act4',name:'Act 4',lv:[45,51],hub:'Kingsmarch',boss:'Tavakai',items:[
   ['a4a','Mist-shrouded Tome (Journey’s End → Tujen)','2 weapon set points',{wp:2}],
   ['a4b','White Silver Coin → Navali','2 weapon set points',{wp:2}],
   ['a4c','Navali’s Rest (free Matiki first)','+5% max mana',{}],
   ['a4d','Three tattoo tests','+res or +attributes',{}],
   ['a4e','Blind Beast (Isle of Kin) potion','+10% lightning res',{light:10}],
   ['a4f','Great White One (Whakapanu)','A lesson of your choice',{}],
   ['a4g','Goddess of Justice (Abandoned Prison)','Flask recovery',{}]]},
 {id:'act5',name:'Act 5',lv:[52,59],hub:'The Hideaway, Oriath',boss:'Lumerius',items:[
   ['a5a','Mysterious Vial (Cisterns → Elwynian)','+5% max life',{}],
   ['a5b','Dear Veronica (Grand Arena → Hideaway)','2 weapon set points',{wp:2}],
   ['a5c','Gemcrust Skull (Blighted Crypt)','+40 Spirit',{sp:40}],
   ['a5d','Armando (Den of Pleasure)','2 weapon set points',{wp:2}]]},
 {id:'act6',name:'Act 6',lv:[60,64],hub:'All That Remains',boss:'The Beast',items:[
   ['a6a','Oriana’s book (wait ~30s for the drop)','2 weapon set points',{wp:2}],
   ['a6b','The Beast, then Doryani (Ziggurat Refuge)','2 weapon set points',{wp:2}]]},
 {id:'maps',name:'Maps',lv:[65,100],hub:'Ziggurat Refuge',boss:'Arbiters',items:[
   ['e1','Talk to Doryani: first Waystone','Atlas unlocks',{}],
   ['e2','Clear a Precursor Tower','Opens the Ancient Gateway',{}],
   ['e10','Delirium: free Elder Madox','Lets you anoint your amulet',{}],
   ['e3','Western Enigma Chamber: Count Geonor','Crisis Fragment. Needs a tier 11+ Waystone',{}],
   ['e4','Eastern Enigma Chamber: Doryani','Crisis Fragment. Needs a tier 11+ Waystone',{}],
   ['e5','Arbiter of Ash','Main Atlas tree, and the way to the Halls',{}],
   ['e6','Patriarch + Matriarch Halls','Origin Spark and Cradle. Needs tier 15+ Waystones',{}],
   ['e7','Arbiter of Divinity','End of the Fortress story',{}],
   ['e8','4th Ascendancy (level 75+)','Final ascendancy points',{}],
   ['e9','One league mechanic to its boss','Loot + its own tree',{}]]}
];

// Level by which each of the four ascendancy trials should be done.
export const ASCEND_BY = [22, 40, 60, 75];
