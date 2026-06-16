<template>
	<div class="w-full border rounded-sm p-2 h-fit shadow-lg shadow-black/20">
		<h1 class="header text-center text-xl">Attacks</h1>

		<div class="grid grid-cols-4 font-bold text-end">
			<span class="text-start">Name</span>
			<span>Range</span>
			<span>Hit/DC</span>
			<span>Damage</span>
		</div>

		<div
			v-for="attack in character.attacks"
			class="grid grid-cols-4 text-end font-medium border-t mt-1">
			<h2 class="text-start text-xl">
				{{ attack.name }}
			</h2>
			<span class="text-xl">{{ attack.range }}</span>
			<span class="text-xl">{{ attack.hitDc }}</span>
			<span class="text-xl">{{ attack.damage }}</span>
			<span
				class="col-span-4 font-normal text-start text-xs leading-3 italic text-stone-500">
				{{ attack.notes }}
			</span>
			<span class="col-span-4 font-normal text-start leading-4">
				{{ attack.masteryAttack }}
			</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import { character } from "../character";
</script>
