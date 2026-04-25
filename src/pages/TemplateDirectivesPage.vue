<script setup lang="ts">
import { Button, Card, Tag, ToggleSwitch } from 'primevue';
import { ref } from 'vue';

const on = ref(true);
const tasks = ref([
    { id: 1, title: 'Task 1', done: false },
    { id: 2, title: 'Task 2', done: false },
    { id: 3, title: 'Task 3', done: false },
]);

function toggleStatus(id: number) {
    const taskToChange = tasks.value.find(task => task.id === id);
    if (taskToChange) {
        taskToChange.done = !taskToChange.done;
    }
}

</script>

<template>
    <div class="page">
        <h1>Шаблон и директивы</h1>

        <Card>
            <template #title>Директивы</template>
            <template #content>
                <div class="row">
                    <ToggleSwitch v-model="on" input-id="sw" />
                    <label for="sw">Показать блок (v-if)</label>
                </div>
                <Tag v-if="on" class="mt" severity="success" value="Блок отображается" />
                <Tag v-else class="mt" severity="danger" value="Блок не отображается" />

                <div v-if="on">
                    <p class="sub">Список задач (v-for)</p>
                    <ul class="list">
                        <li v-for="task in tasks" :key="task.id">
                            <span :class="{ done: task.done }">{{ task.title }}</span>
                            <Button size="small" text :label="task.done ? 'Вернуть' : 'Выполнить'"
                                @click="toggleStatus(task.id)" />
                        </li>
                    </ul>
                </div>
            </template>
        </Card>
    </div>
</template>

<style scoped>
.row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.95rem;
}

.mt {
    margin-top: 0.65rem;
}

.sub {
    margin: 1rem 0 0.35rem;
    font-size: 0.85rem;
    color: var(--p-text-muted-color);
}

.muted {
    margin: 0;
    color: var(--p-text-muted-color);
    font-size: 0.9rem;
}

.list {
    margin: 0;
    padding-left: 1.1rem;
}

li {
    margin: 0.35rem 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.done {
    text-decoration: line-through;
    opacity: 0.6;
}
</style>