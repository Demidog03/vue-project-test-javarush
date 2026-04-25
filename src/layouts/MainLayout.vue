<script setup lang="ts">
import { Menubar } from 'primevue';
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();
const route = useRoute();

const items = computed(() => [
    {
        label: 'Главная',
        icon: 'pi pi-home',
        command: () => router.push({ name: 'home' }),
        class: route.name === 'home' ? 'p-focus' : undefined,
    },
    {
        label: 'Реактивность',
        icon: 'pi pi-refresh',
        command: () => router.push({ name: 'reactivity' }),
        class: route.name === 'reactivity' ? 'p-focus' : undefined,
    },
    {
        label: 'Шаблон и директивы',
        icon: 'pi pi-file-edit',
        command: () => router.push({ name: 'templates' }),
        class: route.name === 'templates' ? 'p-focus' : undefined,
    },
    {
        label: 'Компоненты и слоты',
        icon: 'pi pi-cog',
        command: () => router.push({ name: 'components' }),
        class: route.name === 'components' ? 'p-focus' : undefined,
    },
    {
        label: 'Pinia',
        icon: 'pi pi-database',
        command: () => router.push({ name: 'pinia' }),
        class: route.name === 'pinia' ? 'p-focus' : undefined,
    }
])

</script>

<template>
    <div class="shell">
        <Menubar :model="items" class="bar">
            <template #start>
                <span class="brand">Vue-практикум</span>
            </template>
            <template #end>
                <span class="hint">{{ String(route.meta.title ?? '') }}</span>
            </template>
        </Menubar>
        <main class="main">
            <router-view />
        </main>
    </div>
</template>

<style scoped>
.shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.bar {
    border-radius: 0;
    border-width: 0 0 1px 0;
}

.brand {
    font-weight: 700;
    margin-right: 0.5rem;
    white-space: nowrap;
}

.hint {
    font-size: 0.8rem;
    color: var(--p-text-muted-color);
    max-width: 10rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.main {
    flex: 1;
    padding: 20px;
}

.bar :deep(li.nav-current .p-menubar-item-link) {
    color: var(--p-primary-color, #3b82f6);
    font-weight: 600;
}
</style>