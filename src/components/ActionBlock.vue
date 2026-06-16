<template>
	<div class="text-sm">
		<h3 class="font-bold inline">{{ action.name }}</h3>
		<span> - </span>
		<p class="inline whitespace-pre-wrap">
			{{ action.description }}
		</p>
	</div>
</template>

<script setup lang="ts">
import { Action } from "../types";

defineProps<{
	action: Action;
}>();
</script>
