<template>
	<a4-page>
		<stat-blocks />
		<div class="grid grid-cols-3 gap-2 my-2">
			<div class="flex flex-col gap-2">
				<charges />
				<spell-slots
					class="self-start justify-self-start place-self-start" />
			</div>
			<div class="flex flex-col gap-2 col-span-2">
				<health-block />
				<attacks />
			</div>
		</div>
	</a4-page>
	<a4-page>
		<div class="flex flex-col gap-2">
			<action-set
				title="Actions"
				:actions="character.actions" />
			<action-set
				title="Bonus Actions"
				:actions="character.bonusActions" />
			<action-set
				title="Maneuvers"
				:actions="character.maneuvers" />
			<action-set
				title="Reactions"
				:actions="character.reactions" />
		</div>
	</a4-page>
	<a4-page>
		<spell-sheet />
	</a4-page>
</template>

<script setup lang="ts">
import { character } from "./character.ts";
import A4Page from "./components/A4Page.vue";
import ActionSet from "./components/ActionSet.vue";
import Attacks from "./components/Attacks.vue";
import Charges from "./components/Charges.vue";
import HealthBlock from "./components/HealthBlock.vue";
import SpellSheet from "./components/SpellSheet.vue";
import SpellSlots from "./components/SpellSlots.vue";
import StatBlocks from "./components/StatBlocks.vue";
</script>
