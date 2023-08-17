<template>
    <div>
        <h1 
            class="ion-text-center" 
            :class="{ 'error-text' : fs?.hasErrors }"
            style="font-size:3.0rem;">
            {{ fs?.formattedValue || 'DD/MM/YYYY' }}
        </h1>
        <calendar-months :date="fs?.meta?.date" @on-month="selectMonth" @on-dismiss="showMonthSelector=false" :present="showMonthSelector"/>
        <day-picker :date="fs?.meta?.date" @on-day="selectDay" @on-dismiss="showDaySelector=false" :present="showDaySelector" />
        <year-picker :date="fs?.meta?.date" @on-year="selectYear" @on-dismiss="showYearSelector=false" :present="showYearSelector"/>
        <ion-grid :class="{ 'error-border' : fs?.hasErrors }" class="his-floating-keyboard">
            <ion-row>
                <ion-col sm-size="12"> 
                    <picker-selector
                        :value="day"
                        @onValue="showDaySelector=true"
                        @onIncrement="add('day')"
                        @onDecrement="subtract('day')"
                    />
                </ion-col>
                <ion-col sm-size="12"> 
                    <picker-selector
                        :value="month"
                        @onValue="showMonthSelector=true"
                        @onIncrement="add('month')"
                        @onDecrement="subtract('month')"
                    />
                </ion-col>
                <ion-col sm-size="12">
                    <picker-selector
                        :value="year"
                        @onValue="showYearSelector=true"
                        @onIncrement="add('year')"
                        @onDecrement="subtract('year')"
                    />
                </ion-col>
            </ion-row>
        </ion-grid>
    </div>
</template>
<script setup lang="ts">
import dayjs from "dayjs"
import PickerSelector from "@/components/PickerSelector.vue"
import { FieldState } from "@/interfaces";
import { IonGrid, IonCol, IonRow } from '@ionic/vue'
import { PropType, computed, ref, watch } from "vue";
import CalendarMonths from "@/components/MonthPicker.vue"
import DayPicker from "@/components/DayPicker.vue";
import YearPicker from "@/components/YearPicker.vue";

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

const showMonthSelector = ref(false)
const showDaySelector = ref(false)
const showYearSelector = ref(false)
const year = computed(() => `${dayjs(props.fs?.meta?.date).get('year')}`)
const month = computed(() => dayjs(props.fs?.meta?.date).format('MMMM'))
const day = computed(() => `${dayjs(props.fs?.meta?.date).format('DD')}`)

function updateState(state: Record<string, any>) {
    const date = state.meta?.date
    let val = ''
    if (date) val = dayjs(date).format('YYYY-MM-DD')
    if (props.update) {
        props.update({
            ...state,
            hasErrors: false,
            error: undefined,
            hasValue: val ? true : false,
            rawValue: val,
            valueOption: {
                label: val,
                value: val
            },
            formattedValue: date ? dayjs(date).format('DD/MMM/YYYY') : ''
        })
    }
}

function add(unit: 'month'|'year'|'day') {
    updateState({
        meta: {
            ...(props.fs?.meta||{}),
            date: dayjs(props.fs?.meta?.date).add(1, unit)
        }
    })
}

function subtract(unit: 'month'|'year'|'day') {
    updateState({
        meta: {
            ...(props.fs?.meta||{}),
            date: dayjs(props.fs?.meta?.date).subtract(1, unit)
        }
    })
}

function selectDay(day: number) {
    updateState({
        meta: {
            ...(props.fs?.meta||{}),
            date: dayjs(props.fs?.meta?.date).set('date', day)
        }
    })
    showDaySelector.value = false
}

function selectYear(year: number) {
    updateState({
        meta: {
            ...(props.fs?.meta||{}),
            date: dayjs(props.fs?.meta?.date).set('year', year)
        }
    })
    showYearSelector.value =false
}

function selectMonth(month: number) {
    updateState({
        meta: {
            ...(props.fs?.meta||{}),
            date: dayjs(props.fs?.meta?.date).set('month', month)
        }
    })
    showMonthSelector.value = false
}

watch(() => props.fs, (fs) => {
    if (fs && !fs.meta?.dateInitialised) {
        updateState({
            meta: {
                dateInitialised: true,
                date: fs.rawValue
            },
            buttons: {
                ...fs.buttons,
                now: {
                    index: 1,
                    slot: "start",
                    name: "Current date",
                    visible: true,
                    action: () => {
                        updateState({
                            meta: {
                                ...(props.fs?.meta||{}),
                                date: dayjs().format('YYYY-MM-DD')
                            }
                        })
                    }
                }
            }
        })
    }
}, { immediate: true, deep: true })
</script>