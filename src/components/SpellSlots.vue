<template>
	<div class="p-2 border rounded-sm w-full shadow-lg shadow-black/20">
		<h2 class="text-xl header text-center mb-2">Spell Slots</h2>

		<div class="flex gap-1 justify-center w-full">
			<div class="flex items-center pr-1 border-r">
				<h3 class="leading-3 w-max">Level 1</h3>
				<div class="flex gap-1 m-1">
					<check-square v-for="_ in 4" />
				</div>
			</div>

			<div class="flex items-center">
				<h3 class="leading-3 w-max">Level 2</h3>
				<div class="flex gap-1 m-1">
					<check-square v-for="_ in 2" />
				</div>
			</div>
		</div>

		<div class="flex flex-col gap-2 w-fit mx-auto text-end mt-2">
			<div class="flex items-center justify-between gap-2">
				<h4 class="w-full">Spellcasting Modifier</h4>
				<span>-</span>
				<div
					class="aspect-square rounded-sm size-8 grid place-items-center outline text-2xl">
					+5
				</div>
			</div>
			<div class="flex items-center justify-between gap-2">
				<h4 class="w-full">Spell Attack Modifier</h4>
				<span>-</span>
				<div
					class="aspect-square rounded-sm size-8 grid place-items-center outline text-2xl">
					+9
				</div>
			</div>
			<div class="flex items-center justify-between gap-2">
				<h4 class="w-full">Spell Save DC</h4>
				<span>-</span>
				<div
					class="aspect-square rounded-sm size-8 grid place-items-center outline text-2xl">
					17
				</div>
			</div>
			<div class="flex items-center justify-between gap-2">
				<h4 class="w-full">Cleric Cantrips</h4>
				<span>-</span>
				<div
					class="aspect-square rounded-sm size-8 grid place-items-center outline text-2xl">
					4
				</div>
			</div>
			<div class="flex items-center justify-between gap-2">
				<h4 class="w-full">Additional Prepared Spells</h4>
				<span>-</span>
				<div
					class="aspect-square rounded-sm size-8 grid place-items-center outline text-2xl">
					7
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import CheckSquare from "./CheckSquare.vue";
</script>
