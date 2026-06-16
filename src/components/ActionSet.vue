<template>
	<div class="border rounded-sm p-2 shadow-lg shadow-black/20">
		<h2 class="text-lg text-center font-semibold header">
			{{ title }}
		</h2>
		<div>
			<action-block
				v-for="action in actions"
				:action="action" />
		</div>
	</div>
</template>

<script setup lang="ts">
import { Action } from "../types.ts";
import ActionBlock from "./ActionBlock.vue";
defineProps<{
	title: string;
	actions: Action[];
}>();
</script>
