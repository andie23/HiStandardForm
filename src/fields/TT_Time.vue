<template>
    <div>
        <h1 
            class="ion-text-center" 
            :class="{ 'error-text' : fs?.hasErrors }"
            style="font-size:3.0rem;">
            {{ fs?.formattedValue || 'HH:MM' }}
        </h1>
        <ion-grid :class="{ 'error-border' : fs?.hasErrors }" class="his-floating-keyboard">
            <ion-row>
                <ion-col sm-size="12">
                    <picker-selector
                        label="Hours"
                        :value="hours"
                        @onIncrement="addHours"
                        @onDecrement="subtractHours"
                    />
                </ion-col>
                <ion-col sm-size="12"> 
                    <picker-selector
                        label="Minutes"
                        :value="minutes"
                        @onIncrement="addMinutes"
                        @onDecrement="subtractMinutes"
                    />
                </ion-col>
            </ion-row>
        </ion-grid>
    </div>
</template>
<script setup lang="ts">
import PickerSelector from "@/components/PickerSelector.vue"
import { FieldState } from "@/interfaces";
import { IonGrid, IonCol, IonRow } from '@ionic/vue'
import { PropType, computed, watch } from "vue";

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

const hours = computed(() => fmtNumber(props.fs?.meta?.hours))
const minutes = computed(() => fmtNumber(props.fs?.meta?.minutes))

function fmtNumber(num: number) {
    if (typeof num === 'number') {
        return num < 10 ? `0${num}` : `${num}`
    }
    return `${num||''}`
}

function updateState(state: Record<string, any>) {
    if (props.update) {
        const time = `${fmtNumber(state.meta.hours)}:${fmtNumber(state.meta.minutes)}`
        props.update({
            ...state,
            hasErrors: false,
            error: undefined,
            valueOption: {
                label: time,
                value: time
            },
            hasValue: true,
            rawValue: time,
            formattedValue: time,
        })
    }
}

function addHours() {
    let hours = props.fs?.meta?.hours||0
    if (hours >= 23) {
        hours = 0
    } else {
        ++hours
    }
    updateState({
        meta: { ...props.fs?.meta, hours }
    })
}

function subtractHours() {
    let hours = props.fs?.meta?.hours||0
    if (hours > 0) {
        --hours
    } else {
        hours = 23
    }
    updateState({
        meta: { ...props.fs?.meta, hours }
    })
}

function addMinutes() {
    let minutes = props.fs?.meta?.minutes||0
    if (minutes >= 59) {
        addHours()
        minutes = 0
    } else {
        minutes += 1
    }
    updateState({
        meta: { ...props.fs?.meta, minutes }
    })
}

function subtractMinutes() {
    let minutes = props.fs?.meta?.minutes
    if (minutes > 0) {
        --minutes
    } else {
        subtractHours()
        minutes = 59
    }
    updateState({
        meta: { ...props.fs?.meta, minutes }
    })
}

watch(() => props.fs, (fs) => {
    if (fs && !fs.meta?.timeInitialised) {
        updateState({
            meta: {
                hours: 0,
                minutes: 0,
                timeInitialised: true
            },
            buttons: {
                ...fs.buttons,
                now: {
                    index: 1,
                    slot: "start",
                    name: "Current time",
                    visible: true,
                    action: () => {
                        const now = new Date();
                        updateState({
                            meta: {
                                ...(props.fs?.meta||{}),
                                hours: now.getHours(),
                                minutes: now.getMinutes() 
                            }
                        })
                    }
                }
            }
        })
    }
}, { immediate: true, deep: true })
</script>