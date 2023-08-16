<template>
    <ion-modal @willDismiss="emit('onDismiss')" :is-open="present||false">
        <ion-page>
            <ion-header>
                <ion-toolbar>
                    <ion-title class="ion-text-center">
                        Select a month
                    </ion-title>
                </ion-toolbar>
            </ion-header>
            <ion-content>
                <ion-grid>
                    <ion-row v-for="(monthRow, index) in months" :key="index">
                        <ion-col 
                            size-sm="12"
                            size-md="4"
                            style="height: 13.4vh; font-size:1.5rem;"
                            v-for="(month, monthIndex) in monthRow" 
                            :key="monthIndex"
                            class="ion-padding ion-text-center">
                           <ion-button
                            color="dark"                         
                            @click="emit('onMonth', shortMonthToNumeric[month])"
                             size="large"
                             fill="clear">
                             {{ month }}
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

defineProps({
    present: Boolean
})
const emit = defineEmits(['onMonth', 'onDismiss'])

function xxx() {
    alert('Ariba!')
}
const months = [
    ["Jan", "Feb", "Mar"], 
    ["Apr", "May", "Jun"], 
    ["Jul", "Aug", "Sep"], 
    ["Oct", "Nov", "Dec"]
]
const shortMonthToNumeric: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11
};
</script>