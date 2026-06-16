<template>
	<div
		class="p-2 border rounded-sm grid grid-cols-[min-content_repeat(5,auto)] max-w-full gap-x-2 items-center text-xs shadow-lg shadow-black/20">
		<h3 class="uppercase font-bold text-center">Prep</h3>
		<h3 class="uppercase font-bold text-center">Name</h3>
		<h3 class="uppercase font-bold text-center">Casting Time</h3>
		<h3 class="uppercase font-bold text-center">Range</h3>
		<h3 class="uppercase font-bold text-center">Duration</h3>
		<h3 class="uppercase font-bold text-center">Components</h3>
		<hr class="col-span-6" />
		<template v-for="(spellLevel, i) in spellData">
			<h2
				class="font-cinzel text-header text-base font-bold col-span-6 mt-2">
				{{ i == 0 ? "Cantrips" : `Level ${i}` }}
			</h2>
			<template
				v-for="(spell, i) in spellLevel"
				class="flex items-center gap-2">
				<hr
					v-if="i !== 0"
					class="col-span-6 my-0.5" />
				<check-circle :checked="spell.alwaysPrepared" />
				<h3>{{ spell.name }}</h3>
				<h3>{{ spell.castTime }}</h3>
				<h3>{{ spell.range }}</h3>
				<h3>{{ spell.duration }}</h3>
				<h3>{{ spell.components }}</h3>
			</template>
		</template>
	</div>
</template>

<script setup lang="ts">
import { spellData } from "../spellData";
import CheckCircle from "./CheckCircleSmall.vue";
</script>
