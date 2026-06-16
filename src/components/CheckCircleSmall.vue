<template>
	<div
		class="rounded-full size-3 aspect-square outline"
		:class="checked ? 'bg-black' : ''" />
</template>

<script setup lang="ts">
withDefaults(defineProps<{ checked: boolean }>(), { checked: false });
</script>
