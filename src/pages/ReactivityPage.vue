<script setup lang="ts">
import { Button, Card, Fieldset, InputNumber, InputText, Tag } from 'primevue';
import { reactive, ref } from 'vue';
import { useCounterStore } from '@/stores/counter';
import { storeToRefs } from 'pinia';

const counterStore = useCounterStore();
const { doubleCount } = storeToRefs(counterStore);
const count = ref(0);
const user = reactive({
    firstName: 'Иван',
    lastName: 'Иванов',
});

function increaseCount() {
    count.value++;
}

function resetForm() {
    user.firstName = 'Иван';
    user.lastName = 'Иванов';
}

</script>

<template>
    <div class="page">
        <h1>Реактивность</h1>
        <Card>
            <template #title>Примеры</template>
            <template #content>
                <Fieldset legend="Счетчик">
                    <Button label="Увеличить" icon="pi pi-plus" @click="increaseCount" />
                    <InputNumber class="ml" v-model="count" show-buttons :min="0" :max="100" :step="1" />
                    <Tag class="ml" :value="count" />
                </Fieldset>

                <Fieldset legend="Форма = Имя Фамилия" class="mt">
                    <Button label="Сбросить" icon="pi pi-refresh" @click="resetForm" />
                    <div class="row">
                        <label class="lbl">Имя
                            <InputText v-model="user.firstName" fuild />
                        </label>
                        <label class="lbl">Фамилия
                            <InputText v-model="user.lastName" fuild />
                        </label>
                    </div>
                    <p class="small">Полное имя: <strong>{{ user.firstName }} {{ user.lastName }}</strong></p>
                </Fieldset>
            </template>
        </Card>
    </div>
</template>

<style scoped>
.ml {
    margin-left: 0.5rem;
}

.mt {
    margin-top: 1rem;
}

.row {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
}

.lbl {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    font-size: 0.9rem;
}

.small {
    margin: 0.75rem 0 0;
    font-size: 0.9rem;
    color: var(--p-text-muted-color);
}

.log {
    margin: 0.5rem 0 0;
    padding-left: 1.1rem;
    font-size: 0.85rem;
    color: var(--p-text-muted-color);
}
</style>