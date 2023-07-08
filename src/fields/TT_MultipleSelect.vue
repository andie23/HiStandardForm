<template>
    <div field-test-id="multiselect-field">
        Multiple select
    </div>
</template>
<script setup lang="ts">
import { FieldState } from '@/interfaces';
import { PropType } from 'vue';

defineProps({
    fs: {
        type: Object as PropType<FieldState>
    },
    update: {
        type: Function
    }
})
</script>