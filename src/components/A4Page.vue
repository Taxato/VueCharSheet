<template>
	<div class="page">
		<slot />
	</div>
</template>

<style scoped>
.page {
	width: 210mm;
	height: 297mm;
	overflow: hidden;

	padding: 2mm;
	box-sizing: border-box;
	background: url("../assets/paper-texture.png");
}
</style>
