<script setup lang="ts">

</script>

<template>
    <div>
        <div class="title">
            <slot name="title">
                <h2>Title</h2>
            </slot>
        </div>
        <slot>
            <p>No content</p>
        </slot>
        <div class="footer">
            <slot name="footer">
                <p>Footer</p>
            </slot>
        </div>
    </div>
</template>

<style scoped>
.title {
    background-color: #f0f0f0;
    padding: 10px;
    border-radius: 5px;
}

.footer {
    background-color: #5d3a3a;
    padding: 10px;
    border-radius: 5px;
    color: #fff;
}
</style>