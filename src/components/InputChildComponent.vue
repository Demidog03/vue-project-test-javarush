<script setup lang="ts">
const model = defineModel<string>('modelValue');
</script>

<template>
    <input v-model="model" />
</template>

<style scoped></style>