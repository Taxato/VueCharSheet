export function getModifier(abilityScore: number) {
	return Math.floor((abilityScore - 10) / 2);
}

export function formatModifier(modifierScore: number) {
	return modifierScore >= 0 ? `+${modifierScore}` : modifierScore.toString();
}
