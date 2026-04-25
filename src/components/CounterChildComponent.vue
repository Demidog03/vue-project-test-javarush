<script setup lang="ts">
import { Button } from 'primevue';
import InputChildComponent from './InputChildComponent.vue';
import { ref } from 'vue';

interface Props {
    count: number;
}
interface Emits {
    'increaseCount': [{
        value: number;
        testText: string;
    }];
}

defineProps<Props>();
const emit = defineEmits<Emits>();
</script>

<template>
    <div>
        <p>Счетчик: {{ count }}</p>
        <Button label="Увеличить" icon="pi pi-plus"
            @click="$emit('increaseCount', { value: 1, testText: 'testing counter' })" />
    </div>
</template>

<style scoped>
.stack {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    max-width: 22rem;
}

.line {
    margin: 0;
    font-size: 0.95rem;
}

.lbl {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    font-size: 0.9rem;
}
</style>