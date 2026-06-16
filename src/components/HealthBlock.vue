<template>
	<div class="border rounded-sm p-2 shadow-lg shadow-black/20">
		<h1 class="header text-xl text-center mb-2">Health and Armor</h1>
		<div
			class="grid grid-cols-[auto_1px_auto_1px_auto] justify-items-center items-center">
			<h2 class="text-lg">Current HP / Max</h2>
			<div class="row-span-2 h-full bg-stone-500 w-full"></div>
			<h2 class="text-lg">Temporary HP</h2>
			<div class="row-span-2 h-full bg-stone-500 w-full"></div>
			<h2 class="text-lg">Used Hit Dice / Max</h2>

			<div class="text-3xl flex justify-center items-center gap-2 pb-2">
				<div
					class="aspect-square rounded-sm size-10 grid place-items-center outline"></div>
				<span>/ 148</span>
			</div>

			<div class="text-3xl flex justify-center items-center gap-2 pb-2">
				<span>+</span>
				<div
					class="aspect-square rounded-sm size-10 grid place-items-center outline"></div>
			</div>
			<div
				class="height-12 width-8 flex gap-2 items-center justify-center pb-2">
				<div
					class="aspect-square rounded-sm size-10 grid place-items-center outline"></div>
				<span class="text-xl">/ 8d10</span>

				<div
					class="aspect-square rounded-sm size-10 grid place-items-center outline"></div>
				<span class="text-xl">/ 4d8</span>
			</div>

			<hr class="col-span-5 w-full" />

			<h2 class="text-lg">AC</h2>
			<div class="row-span-2 h-full bg-stone-500 w-full"></div>
			<h2 class="text-lg">Animated Shield</h2>
			<div class="row-span-2 h-full bg-stone-500 w-full"></div>
			<h2 class="text-lg">Shield Spell / Shield of Faith</h2>

			<div class="text-3xl flex justify-center items-center gap-2">
				<div
					class="aspect-square rounded-sm size-10 grid place-items-center outline">
					21
				</div>
			</div>

			<div class="text-3xl flex justify-center items-center gap-2">
				<div
					class="aspect-square rounded-sm size-10 grid place-items-center outline"></div>
				<span>+2</span>
			</div>
			<div
				class="height-12 width-8 flex gap-2 items-center justify-center">
				<div
					class="aspect-square rounded-sm size-10 grid place-items-center outline"></div>
				<span class="text-xl text-center leading-4"
					>Shield <br />+5</span
				>

				<div
					class="aspect-square rounded-sm size-10 grid place-items-center outline"></div>
				<span class="text-xl text-center leading-4">SoF <br />+2</span>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts"></script>
