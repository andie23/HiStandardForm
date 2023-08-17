<template>
    <ion-modal @willDismiss="onDismiss" :is-open="present||false">
        <ion-page>
            <ion-header>
                <ion-toolbar>
                    <ion-button @click="yearDown" color="dark" slot="start" size="large" fill="clear">
                        <ion-icon :icon="arrowBack"/>
                    </ion-button>
                    <ion-title class="ion-text-center">
                        Select a year
                    </ion-title>
                    <ion-button @click="yearUp" color="dark" slot="end" size="large" fill="clear">
                        <ion-icon :icon="arrowForward"/>
                    </ion-button>
                </ion-toolbar>
            </ion-header>
            <ion-content>
                <ion-grid>
                    <ion-row v-for="(yearRow, index) in years" :key="index">
                        <ion-col 
                            size-sm="12"
                            size-md="4"
                            style="height: 12.4vh;"
                            v-for="(year, yearIndex) in yearRow" 
                            :key="yearIndex"
                            class="ion-padding ion-text-center">
                           <ion-button
                            color="dark"
                            style="font-size:2rem;"                      
                            @click="emit('onYear', year)"
                             size="large"
                             fill="clear">
                                <ion-chip 
                                    color="primary" 
                                    style="font-weight:bold;font-size: 1.4rem;" 
                                    v-if="year === selectedYear">
                                    {{ year }}
                                </ion-chip>
                                <span v-else>
                                {{ year }}
                                </span>
                            </ion-button>
                        </ion-col>
                    </ion-row>
                </ion-grid>
            </ion-content>
      </ion-page>
    </ion-modal>
</template>
<script setup lang="ts">
import { 
    IonChip,
    IonIcon,
    IonButton,
    IonPage,
    IonContent,
    IonTitle,
    IonHeader,
    IonToolbar,
    IonModal,
    IonGrid, 
    IonCol, 
    IonRow 
} from "@ionic/vue"
import { 
    arrowBack,
    arrowForward
} from "ionicons/icons"
import { chunk } from "@/utils"
import { computed, ref, watch } from "vue";
import dayjs from "dayjs";

const props = defineProps({
    present: Boolean,
    date: String
})

const emit = defineEmits(['onYear', 'onDismiss'])

const ROWS_PER_VIEW = 4
const COLS_PER_ROW = 3
const TOTAL_ITEMS = ROWS_PER_VIEW * COLS_PER_ROW
const cursor = ref(0)
const maxYear = ref(0)
const selectedYear = ref(0)
const minYear = computed(() => maxYear.value - TOTAL_ITEMS)

const years = computed(() => {
    const all = []
    for(let y=maxYear.value; y > minYear.value; --y) {
        all.push(y)
    }
    const yearRows =  chunk(all.sort(), COLS_PER_ROW)
    return chunk(yearRows, ROWS_PER_VIEW)[cursor.value]
})

function yearDown() {
    maxYear.value = minYear.value
}

function yearUp() {
    maxYear.value = maxYear.value + TOTAL_ITEMS
}

function onDismiss() {
    emit('onDismiss')
    maxYear.value = selectedYear.value
}

watch(() => props.date, (date) => {
    selectedYear.value = dayjs(date).get('year')
    maxYear.value = selectedYear.value
}, { immediate: true })
</script>