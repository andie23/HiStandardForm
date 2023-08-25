<template>
  <div>
    <calendar-months :date="freeDate.format('YYYY-MM-DD')" @on-month="selectMonth" @on-dismiss="canShowMonthSelector=false" :present="canShowMonthSelector"/>
    <year-picker :date="fs?.rawValue" @on-year="selectYear" @on-dismiss="canShowYearSelector=false" :present="canShowYearSelector" />
    <ion-grid>
      <ion-row>
        <ion-col size-sm="12" size-md="10">
          <ion-grid>
            <ion-row>
              <ion-col size="6">
                <ion-button mode="ios" color="light" class="ion-text-start" @click="moveDownMonth">
                  <ion-icon size="large" :icon="arrowBack"></ion-icon>
                </ion-button>
                <ion-button @click="canShowMonthSelector=true" color="light" mode="ios" style="font-size:1rem;font-weight: bold;">
                  {{displayMonth}}
                </ion-button>
                <ion-button @click="canShowYearSelector=true" color="light" mode="ios" style="font-size:1rem;font-weight: bold;">
                  {{displayYear}}
                </ion-button>
              </ion-col>
              <ion-col size="3"/>
              <ion-col size="3" class="ion-text-end">
                <ion-button mode="ios" color="light" @click="moveUpMonth">
                  <ion-icon size="large" :icon="arrowForward"></ion-icon>
                </ion-button>
              </ion-col>
            </ion-row>
            <ion-row>
              <ion-col class="calendar-day border" v-for="day in days" :key="day">
                <b>{{ day }}</b>
              </ion-col>
            </ion-row>
            <ion-row class="calendar-row" v-for="week in weeks" :key="`${week}`">
              <ion-col 
                class="calendar-date" 
                @click="updateDateValue(day)" 
                :class="{
                  'selected-date': isSelectedDate(day),
                  'error-text': fs?.hasErrors
                }"
                v-for="day in week" :key="day">
                <ion-chip 
                  color="primary" 
                  style="font-weight: bold;
                  font-size:1.6rem;" 
                  v-if="isSelectedDate(day)">
                  {{ day }}
                </ion-chip>
                <span v-if="!isSelectedDate(day)">
                  {{ day > 0 ? day : '' }}
                </span>
              </ion-col>
            </ion-row>
          </ion-grid>
        </ion-col>
        <ion-col size-sm="12" size-md="2">
          <div>
            <h3>{{ fs?.formattedValue || '' }}</h3>
          </div>
        </ion-col>
      </ion-row>
    </ion-grid>
  </div>
</template>
  
<script lang="ts" setup>
import { FieldState } from "@/interfaces";
import {
  IonChip,
  IonIcon,
  IonButton,
  IonGrid,
  IonRow,
  IonCol
} from "@ionic/vue"
import {
  arrowBack,
  arrowForward
} from "ionicons/icons"
import dayjs from "dayjs";
import { PropType, computed, ref, watch } from 'vue';
import CalendarMonths from "@/components/MonthPicker.vue"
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

const canShowMonthSelector = ref(false)
const canShowYearSelector = ref(false)

const days = ['Sun', 'Mon', 'Tues', 'Wed', 'Thur', 'Fri', 'Sat']

const freeDate = computed(() => dayjs(props.fs?.meta?.calendarDate))

const displayYear = computed(() => freeDate.value.format('YYYY'))
const displayMonth = computed(() => freeDate.value.format('MMMM'))

const weeks = computed(() => {
  const currentDate = freeDate.value
  const firstDayOfMonth = currentDate.startOf('month');
  const lastDayOfMonth = currentDate.endOf('month');
  const numDaysInMonth = lastDayOfMonth.date();
  const startDayOfWeek = firstDayOfMonth.day();
  const weeks = [];

  let currentWeek = [];
  let dayOfMonthCounter = 1;

  for (let i = 0; i < 6; i++) { // Assuming a maximum of 6 weeks in a month.
    for (let j = 0; j < 7; j++) { // Assuming 7 days in a week (Sunday to Saturday).

      if (i === 0 && j < startDayOfWeek) {
        currentWeek.push(0); // Pushing placeholder 0 for days before the start of the month.
      } else {
        if (dayOfMonthCounter <= numDaysInMonth) {
          currentWeek.push(dayOfMonthCounter); // Pushing the actual day of the month.
        } else {
          currentWeek.push(0); // Pushing placeholder 0 for days after the end of the month.
        }
        dayOfMonthCounter++;
      }
    }

    weeks.push(currentWeek);
    currentWeek = [];
  }
  return weeks;
});

function updateDateValue(selectedDay: number) {
  if (!selectedDay) return
  if (props.update) {
    const day = selectedDay < 10 ? `0${selectedDay}` : selectedDay
    const value = `${freeDate.value.format('YYYY-MM')}-${day}`
    props.update({
      error: undefined,
      hasErrors: false,
      hasValue: value ? true : false,
      rawValue: value,
      valueOption: {
        label: value,
        value: value
      },
      formattedValue: dayjs(value).format('DD/MMM/YYYY')
    })
  }
}

function isSelectedDate(day: number) {
  return props.fs?.rawValue === `${freeDate.value.format('YYYY-MM')}-${day < 10 ? `0${day}` : day}`
}

function moveUpMonth() {
  if (props.update) {
    props.update({
      meta: {
        ...(props.fs?.meta||{}),
        calendarDate: freeDate.value.add(1, 'month')
      }
    })
  }
}

function moveDownMonth() {
  if (props.update) {
    props.update({
      meta: {
        ...(props.fs?.meta||{}),
        calendarDate: freeDate.value.subtract(1, 'month')
      }
    })
  }
}

function selectMonth(month: number) {
  if (props.update) {
    props.update({
      meta: {
        ...(props.fs?.meta||{}),
        calendarDate: freeDate.value.set('month', month)
      }
    })
    canShowMonthSelector.value=false
  }
}

function selectYear(year: number) {
  if (props.update) {
    props.update({
      meta: {
        ...(props.fs?.meta||{}),
        calendarDate: freeDate.value.set('year', year)
      }
    })
  }
  canShowYearSelector.value =false
}

watch(() => props.fs, (fs) => {
  if (fs && !fs.meta?.calendarInitialised) {
    if (props.update) {
      props.update({
        formattedValue: fs.formattedValue || fs.rawValue ? dayjs(fs.rawValue).format('DD/MMM/YYYY') : '',
        meta: {
          ...fs.meta,
          calendarInitialised: true,
          calendarDate: dayjs(fs.rawValue).format('YYYY-MM-DD')
        }
      })
    }
  }
}, { immediate: true, deep: true })
</script>
  
<style scoped>
ion-grid {
  height: 100%;
}
.border {
  border: 1px solid #5d5d5d57;
}

.calendar-date {
  height: 12vh;
  font-size: 1.5rem;
  background-color: rgb(246, 245, 245);
  border: 1px solid #ccc;
}
.selected-date {
  background-color: white;
  border: solid 1px #6284f3!important;
}
@media screen and (max-height: 768px){
  .calendar-date {
     height: 11vh;
  }
}
</style>
