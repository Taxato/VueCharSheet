<template>
	<div class="grid grid-cols-3 gap-2">
		<stat-block
			v-for="stat in character.stats"
			:stats="stat" />
	</div>
</template>

<script setup lang="ts">
import StatBlock from "./StatBlock.vue";

import { character } from "../character.ts";
</script>
