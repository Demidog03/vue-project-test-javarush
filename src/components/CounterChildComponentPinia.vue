<script setup lang="ts">
import { useCounterStore } from '@/stores/counter';
import { storeToRefs } from 'pinia';

const counterStore = useCounterStore();
const { count } = storeToRefs(counterStore);
</script>

<template>
    <div>
        <p>Дочерний Счетчик: {{ count }}</p>
    </div>
</template>