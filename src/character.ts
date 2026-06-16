import { Ability, Action, Attack, Charge, type Stat } from "./types";

export const PROF = 4;
export const character = {
	proficiencyBonus: PROF,
	stats: [
		{
			name: "STR",
			abilityScore: 20,
			savingThrowProf: true,
			abilities: [
				new Ability("Athletics", true, 0, "Advantage against Grappled"),
			],
		},
		{
			name: "DEX",
			abilityScore: 8,
			savingThrowProf: false,
			abilities: [
				new Ability("Acrobatics"),
				new Ability("Sleight of Hand"),
				new Ability("Stealth", false, 0, "Disadvantage"),
			],
		},
		{
			name: "CON",
			abilityScore: 16,
			savingThrowProf: true,
			savingThrowNotes: "Advantage on Concentration Saves",
			abilities: [],
		},
		{
			name: "INT",
			abilityScore: 11,
			savingThrowProf: false,
			abilities: [
				new Ability("Arcana", true, 5),
				new Ability("History", true),
				new Ability("Investigation"),
				new Ability("Nature"),
				new Ability("Religion", false, 5),
			],
		},
		{
			name: "WIS",
			abilityScore: 20,
			savingThrowProf: true,
			abilities: [
				new Ability("Animal Handling"),
				new Ability("Insight", true),
				new Ability("Medicine"),
				new Ability("Perception", true),
				new Ability("Survival"),
			],
		},
		{
			name: "CHA",
			abilityScore: 12,
			savingThrowProf: false,
			abilities: [
				new Ability("Deception"),
				new Ability("Intimidation"),
				new Ability("Performance"),
				new Ability("Persuasion"),
			],
		},
	] as Stat[],
	charges: [
		new Charge(
			"Channel Divinity",
			2,
			"You can channel energy directly from the Outer Planes to fuel magical effects. When you use this class's Channel Divinity, you can choose which effect to create.",
			"Long Rest"
		),
		new Charge(
			"Fire's Burn",
			PROF,
			"When you hit a target with an attack roll and deal damage to it, you can also deal 1d10 Fire damage to that target.",
			"Long Rest"
		),
		new Charge(
			"Superiority Dice - d8",
			5,
			"You learn maneuvers that are fueled by special dice called Superiority Dice. Many maneuvers enhance an attack in some way. You can use only one maneuver per attack.",
			"Long Rest"
		),
		new Charge(
			"Second wind",
			3,
			"As a Bonus Action, you can draw upon a limited well of physical and mental stamina and regain 1d10+8 HP.",
			"Long Rest"
		),
		new Charge(
			"Action Surge",
			1,
			"On your turn you can take one additional action, except the Magic action.",
			"Short Rest / Long Rest"
		),
		new Charge(
			"Know Your Enemy",
			1,
			"As a Bonus Action, you can discern the Immunities, Resistances, and Vulnerabilities of a creature you can see within 30 ft. of you.",
			"Long Rest / Superiority Die (no action required)"
		),
		new Charge(
			"Large Form",
			1,
			"As a Bonus Action, you can change your size to Large for 10 minutes or until you end it (no action required). For the duration, you have Advantage on Strength checks, and your Speed increases by 10 feet.",
			"Long Rest"
		),
		new Charge(
			"Free Shield Spell",
			1,
			"One free use of the Shield Spell",
			"Long Rest (Can still cast with Spell Slots)"
		),
	] as Charge[],
	actions: [
		new Action(
			"Combat Actions",
			"Attack (x2), Dash, Disengage, Dodge, Grapple, Help, Hide, Improvise, Influence, Magic, Ready, Search, Shove, Study, Utilize"
		),
		new Action(
			"Endless Arsenal",
			`Once per turn, as part of the Attack action, before or after the attack, you may use your free item interaction to do either:
• Summon Armament: Summon a weapon (or 2 one-handed weapons) from the Arsenal into your hands
• Dismiss Armament: Unequip held weapon (or weapons if dual wielding) and return it to the pocket dimension. To store a weapon in the Arsenal you must have Mastery of that weapon.
• Armament Momentum: Swap your current held weapon(s) with a different one in the Arsenal`
		),
		new Action(
			"Armament Momentum",
			"When using the gauntlets to swap to a different weapon from the Arsenal (not simply equipping a weapon, specifically swapping out) you will get advantage on your next attack. This effect only works if swapping to a weapon you have not used in the last turn"
		),
		new Action(
			"Channel Divinity: Divine Spark",
			`You point your Holy Symbol at another creature you can see within 30 ft. of you and focus divine energy at it. You either:
• Restore 1d8+5 HP to the creature.
• Force the creature to make a DC 17 Con. saving throw. On a failed save, the creature takes 1d8+5 Necrotic or Radiant damage (your choice), or half as much on a successful save.`
		),
		new Action(
			"Channel Divinity: Preserve Life",
			"As a Magic Action, you can expend a use of your Channel Divinity to restore 20 HP to Bloodied creatures within 30 ft. of yourself (which can include you), and divide the HP among them. This feature can restore a creature to no more than half its Hit Point maximum."
		),
		new Action(
			"Channel Divinity: Turn Undead",
			"You present your Holy Symbol and censure Undead creatures. Each Undead of your choice within 30 ft. of you must make a DC 17 Wis. saving throw. If the creature fails its save, it has the Frightened and Incapacitated conditions for 1 minute, and for that duration, it tries to move as far from you as it can on its turns. This effect ends early if the creature takes damage, if you have the Incapacitated condition, or if you die"
		),
		new Action(
			"Fire's Burn (Fire Giant)",
			"When you hit a target with an attack roll and deal damage to it, you can also deal 1d10 Fire damage to it."
		),
	] as Action[],
	bonusActions: [
		new Action(
			"Spells",
			"Healing Word, Sanctuary, Shield of Faith, Lesser Restoration, Spiritual Weapon"
		),
		new Action(
			"Second Wind",
			"You can draw upon a limited well of physical and mental stamina and regain 1d10+8 HP."
		),
		new Action(
			"Second Wind: Tactical Shift",
			"Whenever you activate your Second Wind with a Bonus Action, you can move up to 17(22 if Large) ft. without provoking Opportunity Attacks"
		),
		new Action(
			"Activate Large Form",
			"You change your size to Large for 10 minutes or until you end it (no action required). For the duration, you have Advantage on Strength checks, and your Speed increases by 10 feet."
		),
		new Action(
			"Hew",
			"Immediately after you score a Critical Hit with a Melee weapon or reduce a creature to 0 Hit Points with one, you can make one attack with the same weapon as a Bonus Action."
		),
		new Action(
			"Know Your Enemy",
			"You can discern the Immunities, Resistances, and Vulnerabilities of a creature you can see within 30 ft. of you."
		),
	] as Action[],
	reactions: [
		new Action("Maneuver: Parry", "See Maneuvers"),
		new Action(
			"Reactive Spell",
			"When a creature provokes an Opportunity Attack from you, you can take a Reaction to cast a spell at the creature rather than making an Opportunity Attack. The spell must have a casting time of one action and must target only that creature."
		),
	] as Action[],
	maneuvers: [
		new Action(
			"Maneuver: Disarming Attack",
			"When you hit a creature with an attack roll, you can expend one Superiority Die and add the die to the attack's damage roll. The target must succeed on a DC 17 Str. saving throw or drop one object of your choice that it's holding, which lands in its space."
		),

		new Action(
			"Maneuver: Menacing Attack",
			"When you hit a creature with an attack roll, you can expend one Superiority Die and add the die to the attack's damage roll. The target must succeed on a DC 17 Wis. saving throw, or have the Frightened condition until the end of your next turn."
		),
		new Action(
			"Maneuver: Precision Attack",
			"When you miss with an attack roll, you can expend one Superiority Die and add the die to the attack roll."
		),
		new Action(
			"Maneuver: Parry",
			"When another creature damages you with a melee attack, you can take a Reaction to expend one Superiority die to reduce the damage by the number rolled plus 5."
		),
	] as Action[],
	attacks: [
		new Attack(
			"Greatsword",
			"5 ft.",
			"+11",
			"2d6+11 S",
			"Martial, Heavy, Two-Handed, Graze",
			"If your attack roll with a Greatsword misses a creature, you can deal 5 Slashing damage to that creature."
		),
		new Attack(
			"Halberd",
			"10 ft.",
			"+11",
			"1d10+11 S",
			"Martial, Heavy, Reach, Two-Handed, Cleave",
			"If you hit a creature with a melee attack roll using a Halberd, you can make a melee attack roll with the Halberd against a second creature within 5 feet of the first that is also within your reach. On a hit, the second creature takes the Halberd's damage, but don't add your ability modifier to that damage unless that modifier is negative. You can make this extra attack only once per turn."
		),
		new Attack(
			"Maul",
			"5 ft.",
			"+11",
			"2d6+11 B",
			"Martial, Heavy, Two-Handed, Topple",
			"If you hit a creature with a Maul, you can force the creature to make a Constitution saving throw (DC 17). On a failed save, the creature has the Prone condition."
		),
		new Attack(
			"Javelin",
			"30(120) ft.",
			"+11",
			"1d6+7 P",
			"Simple, Thrown, Range(30/120), Slow",
			"If you hit a creature with a Javelin and deal damage to it, you can reduce its Speed by 10 feet until the start of your next turn. If the creature is hit more than once by weapons that have this property, the Speed reduction doesn't exceed 10 feet."
		),
	] as Attack[],
};
