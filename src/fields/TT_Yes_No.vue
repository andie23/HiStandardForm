<template>
    <div class="view-port-card" field-test-id="yes-no-field">
        <ion-item lines="none" class="ion-padding">
            <ion-label
                class="ion-text-wrap"
                :class="{ 'error-text': fs?.hasErrors }"
                style="font-size: 1.8rem;" slot="start">
                {{ fs?.meta?.label || fs?.helpText || '-' }}
            </ion-label>
            <ion-button
                @click="() => onUpdate('Yes')"
                :disabled="fs?.valueOption?.disabled"
                :color="fs?.valueOption?.label === 'Yes' ? 'success' : 'light'" 
                :class="{ 'error-border': fs?.hasErrors }"
                size="large"
                shape="round"
                slot="end">
                Yes
            </ion-button>
            <ion-button
                @click="() => onUpdate('No')"
                :disabled="fs?.valueOption?.disabled"
                :color="props.fs?.valueOption?.label === 'No' ? 'success' : 'light'" 
                :class="{ 'error-border': fs?.hasErrors }"
                size="large"
                shape="round"
                slot="end">
                No
            </ion-button>
        </ion-item>
    </div>
</template>
<script setup lang="ts">
import { FieldState } from "@/interfaces";
import {
    IonItem,
    IonButton,
    IonLabel
} from "@ionic/vue"
import { PropType } from "vue";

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
            rawValue: value,
            hasValue: value ? true : false,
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
ion-button {
    font-size: 1.6rem;
}
</style>