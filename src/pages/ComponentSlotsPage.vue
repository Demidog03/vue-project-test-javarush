<script setup lang="ts">
import CounterChildComponent from '@/components/CounterChildComponent.vue';
import InputChildComponent from '@/components/InputChildComponent.vue';
import SlotsComponent from '@/components/SlotsComponent.vue';
import { Button, Card } from 'primevue';
import { ref } from 'vue';

const count = ref(0);
const text = ref('Hello');
function increaseCount(value: number, testText: string) {
    count.value += value;
    console.log(testText);
}
</script>

<template>
    <div class="page">
        <h1>Компоненты и слоты</h1>
        <p class="muted">props, emit, definModel, слоты</p>

        <Card>
            <template #title>Дочерний компонент</template>
            <template #content>
                <CounterChildComponent :count="count"
                    @increaseCount="({ value, testText }) => increaseCount(value, testText)" />
                <InputChildComponent v-model="text" />
                <p>Text: {{ text }}</p>
                <SlotsComponent>
                    <template #footer>
                        <p>Veronika, Konstantin</p>
                    </template>
                    <template #title>
                        <h2>My Title</h2>
                    </template>
                    <p>My Content</p>
                </SlotsComponent>
            </template>
        </Card>
    </div>
</template>

<style scoped>
.foot {
    margin: 0.75rem 0 0;
    font-size: 0.9rem;
    color: var(--p-text-muted-color);
}
</style>