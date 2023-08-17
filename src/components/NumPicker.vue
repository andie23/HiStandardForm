<template>
    <ion-modal @willDismiss="onDismiss" :is-open="present||false">
        <ion-page>
            <ion-header>
                <ion-toolbar>
                    <ion-title class="ion-text-center">
                        {{ title }}
                    </ion-title>
                </ion-toolbar>
            </ion-header>
            <ion-content>
                <ion-grid>
                    <ion-row v-for="(row, index) in numbers" :key="index">
                        <ion-col 
                            size-sm="12"
                            size-md="3"
                            v-for="(num, rowIndex) in row" 
                            style="height: 8.4vh;"
                            :key="rowIndex"
                            class="ion-text-center">
                           <ion-button
                                style="font-size:2rem;"
                                color="dark"
                                @click="emit('onNum', num);onDismiss()"
                                size="large"
                                fill="clear">
                                {{ num < 10 ? `0${num}` : num }}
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
import { chunk } from "@/utils"
import { computed } from "vue";

const props = defineProps({
    present: Boolean,
    title: String,
    min: Number,
    max: Number
})

const emit = defineEmits(['onNum', 'onDismiss'])

const numbers = computed(() => {
    const all = []
    if (typeof props.min === 'number' && typeof props.max === 'number') {
        for(let y=props.min; y <= props?.max; ++y) {
            all.push(y)
        }
        const rows =  chunk(all, 4)
        return rows
    }
    return []
})

function onDismiss() {
    emit('onDismiss')
}
</script>