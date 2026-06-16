<template>
	<div
		class="size-4 aspect-square outline"
		:class="checked ? 'bg-black' : ''" />
</template>

<script setup lang="ts">
withDefaults(defineProps<{ checked?: boolean }>(), { checked: false });
</script>
