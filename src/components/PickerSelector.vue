<template>
    <ion-grid class="his-card"> 
        <ion-row v-if="label">
            <ion-col style="font-weight:bold" class="ion-text-center">
                {{ label || '' }}
            </ion-col>
        </ion-row>
        <ion-row> 
            <ion-col size="12">
                <ion-button
                    mode="ios"
                    @click="onIncrement"
                    color="light" 
                    class='w-button'
                    > 
                    +
                </ion-button>
            </ion-col>
        </ion-row>
        <ion-row @click="onValue">
            <ion-col class="ion-text-center ion-margin-vertical"> 
                <ion-chip color="dark" class="large-text">
                    {{ value }}
                </ion-chip>
            </ion-col>
        </ion-row>
        <ion-row> 
            <ion-col size="12">
                <ion-button 
                    mode="ios"
                    @click="onDecrement"
                    color="light" 
                    class='w-button'
                    > 
                    -
                </ion-button>
            </ion-col>
        </ion-row>
    </ion-grid>
</template>
<script lang="ts" setup>
import {
    IonGrid,
    IonRow,
    IonCol,
    IonButton,
    IonChip
} from "@ionic/vue"

defineProps({
    label: {
        type: String
    },
    value: {
        type: String,
        required: true
    }
})

const emit = defineEmits([
    'onIncrement',
    'onDecrement',
    'onValue'
])
const onValue = () => emit('onValue')
const onIncrement = () => emit('onIncrement')
const onDecrement = () => emit('onDecrement')
</script>
<style scoped>
    ion-grid {
        height: 100%;
    }
    .w-button {
        width: 100%;
        height: 6vh;
        font-size: 3em;
        font-weight: bold;
    }
    .large-text {
        font-size: 2em;
    }
</style>