<template>
    <div field-test-id="ip-field">
        <ion-datetime
            size="cover"
            :value="fs?.rawValue"
            :min="fs?.meta?.min"
            :max="fs?.meta?.max"
            :dayValues="fs?.meta?.dayValues"
            :presentation="fs?.meta?.presentation||'date'"
            :multiple="fs?.meta?.multipleDates"
            :disabled="fs?.meta?.disabled||false"
            @ion-change="(e) => onUpdate(e.detail.value)"
        />
    </div>
</template>
<script setup lang="ts">
import {
    IonDatetime
} from "@ionic/vue"
import { FieldState } from '@/interfaces';
import { PropType } from 'vue';

const props = defineProps({
    fs: {
        type: Object as PropType<FieldState>
    },
    update: {
        type: Function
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
</script>
