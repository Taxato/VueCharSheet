<template>
	<div
		class="flex flex-col border rounded-md p-2 w-full shadow-lg shadow-black/20">
		<div class="flex items-center mb-2 gap-2">
			<h2 class="text-3xl grow header">
				{{ stats.name }}
			</h2>
			<h3
				class="text-2xl border rounded-sm size-10 grid place-items-center text-stone-500">
				{{ stats.abilityScore }}
			</h3>
			<h3
				class="text-2xl border rounded-sm size-10 grid place-items-center font-medium">
				{{ formatModifier(getModifier(stats.abilityScore)) }}
			</h3>
		</div>

		<div class="flex items-center gap-1">
			<check-circle :checked="stats.savingThrowProf" />
			<span class="grow">Saving throw</span>
			<span class="font-medium">{{
				formatModifier(
					getModifier(stats.abilityScore) +
						(stats.savingThrowProf ? character.proficiencyBonus : 0)
				)
			}}</span>
		</div>

		<hr
			v-if="stats.abilities.length > 0 || stats.savingThrowNotes"
			class="my-1" />

		<div
			v-if="stats.savingThrowNotes"
			class="font-medium">
			{{ stats.savingThrowNotes }}
		</div>

		<div
			v-for="ability in stats.abilities"
			class="ability">
			<div class="flex items-center gap-1">
				<check-circle :checked="ability.proficient" />
				<div class="grow">
					<span>{{ ability.name }}</span>
					<div
						v-if="ability.extraNotes"
						class="text-xs">
						{{ ability.extraNotes }}
					</div>
				</div>
				<span class="font-medium">{{
					formatModifier(
						getModifier(stats.abilityScore) +
							ability.additionalBonus +
							(ability.proficient
								? character.proficiencyBonus
								: 0)
					)
				}}</span>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { Stat } from "../types";
import CheckCircle from "./CheckCircle.vue";
import { formatModifier, getModifier } from "../utils";
import { character } from "../character";

defineProps<{
	stats: Stat;
}>();
</script>

<style scoped>
@reference "../style.css";

.ability:not(:last-child) {
	@apply border-b border-b-stone-500;
}
</style>
