<template>
    <div field-test-id="text-field">
        <ion-item lines="none" class="ion-padding">
            <ion-input
                class="input-with-border"
                :class="{
                    'error-border': fs?.hasErrors
                }"
                :value="fs?.rawValue"
                @ion-input="(e) => onUpdate(e.target.value)"
                :placeholder="fs?.meta?.placeholder||'Write something...'"
                :type="fs?.meta?.type||'text'"
                :min="fs?.meta?.min"
                :max="fs?.meta?.max"
                :minlength="fs?.meta?.minlength"
                :maxlength="fs?.meta?.maxlength"
                :error-text="fs?.error"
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
import { PropType } from 'vue';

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