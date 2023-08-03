<template>
    <div class="view-port-card" field-test-id="yes-no-field">
        <ion-grid>
            <ion-row v-for="(pair, index) in gridPairs" :key="index">
                <ion-col size-lg="6" size-sm="12" v-for="(option, index) in pair" :key="index">
                    <ion-item style="padding:0.3em;" lines="none">
                        <ion-label
                            class="ion-text-wrap"
                            :class="{ 'error-text': fs?.hasErrors && !option.value }"
                            style="font-size: 1.5rem;">
                            {{ option.label }}
                        </ion-label>
                        <ion-button
                            @click="() => onUpdate(option, 'Yes')"
                            :color="option.value === 'Yes' ? 'success' : 'light'" 
                            :class="{ 'error-border': fs?.hasErrors && !option.value }"
                            :disabled="option.disabled"
                            size="large"
                            shape="round"
                            slot="end">
                            Yes
                        </ion-button>
                        <ion-button
                            @click="() => onUpdate(option, 'No')"
                            :color="option.value === 'No' ? 'success' : 'light'" 
                            :class="{ 'error-border': fs?.hasErrors && !option.value }"
                            :disabled="option.disabled"
                            size="large"
                            shape="round"
                            slot="end">
                            No
                        </ion-button>
                    </ion-item>
                </ion-col>
            </ion-row>
        </ion-grid>
    </div>
</template>
<script setup lang="ts">
import { FieldState } from "@/interfaces";
import {
    IonGrid,
    IonRow,
    IonCol,
    IonItem,
    IonButton,
    IonLabel
} from "@ionic/vue"
import { PropType, computed } from "vue";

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

function groupIntoPairs(arr: any) {
  const pairs = [];
  for (let i = 0; i < arr.length; i += 2) {
    if (i + 1 < arr.length) {
      pairs.push([arr[i], arr[i + 1]]);
    } else {
      pairs.push([arr[i]]);
    }
  }
  return pairs;
}

const gridPairs = computed(() => groupIntoPairs((props.fs?.options||[])))

function onUpdate(valueOption: any, value: 'Yes' | 'No') {
    if (props.update) {
        const val = (props.fs?.options||[]).map((option) => {
            if (option.label === valueOption.label) {
                return {...valueOption, value }
            }
            return option
        })
        props.update({
            rawValue: '',
            options: val,
            error: undefined,
            hasErrors: false,
            valueOptions: val,
            formattedValue: val.map((option) => `${option.label}: ${option.value}`).join(', '),
            hasValue: val.every((v) => ['Yes', 'No'].includes(v.value)),
        })
    }
}

</script>
<style scoped>
ion-button {
    font-size: 1.2rem;
}
</style>