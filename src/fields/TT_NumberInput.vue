<template>
    <div class="view-port-card" field-test-id="text-field">
        <ion-item lines="none" class="ion-padding">
            <ion-input
                type="number"
                class="text-input-box"
                :value="fs?.rawValue"
                @ion-input="(e) => onUpdate(e.target.value)"
                :class="{ 'error-border': fs?.hasErrors }"
                :placeholder="fs?.meta?.placeholder||'Enter numeric value'"
                :min="fs?.meta?.min"
                :max="fs?.meta?.max"
                :minlength="fs?.meta?.minlength"
                :maxlength="fs?.meta?.maxlength"
            />
        </ion-item>
    </div>
</template>
<script setup lang="ts">
import {
    IonItem,
    IonInput
} from "@ionic/vue"
import { FieldState } from '@/interfaces';
import { PropType, watch } from 'vue';
import { NUMBER_PAD_LO } from "@/VirtualKeyboard/KeyboardLayouts"

const props = defineProps({
    fs: {
        type: Object as PropType<FieldState>,
        require: true
    },
    update: {
        type: Function,
        require: true
    }
})

function onUpdate(value: any) {
    if (props.update) {
        props.update({
            error: undefined,
            hasErrors: false,
            hasValue: value ? true : false,
            rawValue: value,
            formattedValue: value,
            valueOption: {
                label: value,
                value: value
            }
        })
    }
}

watch(() => props.fs, (fs) => {
    if (fs) {
        if (!fs?.primaryVirtualKeyboard?.length && props.update) {
            props.update({
                primaryVirtualKeyboard: NUMBER_PAD_LO,
                secondaryVirtualKeyboard: [
                    ['Delete']
                ]
            })
        }
        if (fs.rawValue != fs.valueOption?.label) {
            onUpdate(fs.rawValue)
        }
    }
}, { immediate: true, deep: true })
</script>
