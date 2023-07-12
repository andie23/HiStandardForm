<template>
    <div field-test-id="text-field">
        <ion-item lines="none" class="ion-padding">
            <ion-input
                class="input-with-border"
                :value="fs?.rawValue"
                @ion-input="(e) => onUpdate(e.target.value)"
                :class="{ 'error-border': fs?.hasErrors }"
                :placeholder="fs?.meta?.placeholder||'Write something...'"
                :type="fs?.meta?.type||'text'"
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

const props = defineProps({
    fs: {
        type: Object as PropType<FieldState>,
        require: true
    },
    update: {
        type: Function,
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
        if (!fs?.virtualKeyboard?.length && props.update) {
            props.update({
                virtualKeyboard: [
                    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
                    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', "'"],
                    ['z', 'x', 'c', 'v', 'b', 'n', 'm',',', '.', 'A-Z']
                ],
                showVirtualKeyboard: true
            })
        }
        if (fs.rawValue != fs.valueOption?.label) {
            onUpdate(fs.rawValue)
        }
    }
}, { immediate: true, deep: true })
</script>

<style scoped>
.input-with-border {
  border: 2px solid #ccc;
  border-radius: 10px;
  padding-left: 10px!important;
}
.error-border {
    border: 2px solid #ff1d1d;
}
</style>