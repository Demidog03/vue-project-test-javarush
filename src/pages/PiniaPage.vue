<script setup lang="ts">
import CounterChildComponentPinia from '@/components/CounterChildComponentPinia.vue';
import { useCounterStore } from '@/stores/counter';
import { storeToRefs } from 'pinia';
import { Button, Card } from 'primevue';

const counterStore = useCounterStore();
const { count } = storeToRefs(counterStore);
const increment = counterStore.increment;
const decrement = counterStore.decrement;
const reset = counterStore.reset;
</script>

<template>
    <div class="page">
        <h1>Pinia</h1>
        <Card>
            <template #title>Counter</template>
            <template #content>
                <p>Count: {{ count }}</p>
                <Button label="Increment" icon="pi pi-plus" @click="increment" />
                <Button label="Decrement" icon="pi pi-minus" @click="decrement" />
                <Button label="Reset" icon="pi pi-refresh" @click="reset" />

                <CounterChildComponentPinia />
            </template>
        </Card>
    </div>
</template>

<style scoped>
.line {
    margin: 0 0 0.5rem;
    font-size: 0.95rem;
}

.mr {
    margin-right: 0.35rem;
}

.row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 0.5rem 0 0.75rem;
    align-items: center;
}

.list {
    margin: 0;
    padding: 0;
    list-style: none;
}

li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0.35rem 0;
}

.done {
    text-decoration: line-through;
    opacity: 0.65;
}
</style>