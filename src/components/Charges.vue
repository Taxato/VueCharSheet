<template>
	<div class="h-fit p-2 border rounded-sm shadow-lg shadow-black/30">
		<h2 class="text-xl header text-center mb-2">Charges/Uses</h2>
		<div class="grid grid-cols-[max-content_1fr] items-center">
			<template v-for="(charge, i) in character.charges">
				<hr
					v-if="i !== 0"
					class="col-span-2 my-1" />
				<div class="flex flex-col">
					<h3 class="leading-3 w-max">{{ charge.name }}</h3>
					<span
						class="leading-3 italic text-xs max-w-min min-w-full text-stone-500">
						{{ charge.resetsOn }}
					</span>
				</div>
				<div class="flex gap-1 m-1">
					<check-square v-for="_ in charge.charges" />
				</div>
			</template>
		</div>
	</div>
</template>

<script setup lang="ts">
import { character } from "../character";
import CheckSquare from "./CheckSquare.vue";
</script>
