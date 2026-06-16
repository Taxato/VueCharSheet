export type Stat = {
	name: string;
	abilityScore: number;
	savingThrowProf: boolean;
	abilities: Ability[];
	savingThrowNotes?: string;
};

export class Ability {
	constructor(
		public readonly name: string,
		public readonly proficient: boolean = false,
		public readonly additionalBonus: number = 0,
		public readonly extraNotes?: string
	) {}
}

export class Charge {
	constructor(
		public readonly name: string,
		public readonly charges: number,
		public readonly description: string,
		public readonly resetsOn: string
	) {}
}

export class Action {
	constructor(
		public readonly name: string,
		public readonly description: string
	) {}
}

export class Attack {
	constructor(
		public readonly name: string,
		public readonly range: string,
		public readonly hitDc: string,
		public readonly damage: string,
		public readonly notes: string,
		public readonly masteryAttack: string
	) {}
}
