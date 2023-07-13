<template>
    <div field-test-id="multiple-select-field">
        <ion-item lines="none">
            <ion-input
                :debounce="250"
                data-test="select-filter"
                class="input-with-border"
                :value="fs?.rawValue"
                :placeholder="fs?.meta?.placeholder||'Search list'"
                :type="fs?.meta?.type||'text'"
                :min="fs?.meta?.min"
                :max="fs?.meta?.max"
                :minlength="fs?.meta?.minlength"
                :maxlength="fs?.meta?.maxlength"
                @ion-input="(e) => {
                    if (props.update) {
                        props.update({
                            rawValue: e.detail.value
                        })
                    }
                }"/>
        </ion-item>
        <div v-if="checkedOptions.length">
            <ion-chip 
                :key="index" 
                @click="onUpdate(option)" 
                v-for="(option, index) in checkedOptions" 
                color="primary">
                {{ option.label }}
                <ion-icon :icon="close"></ion-icon>
            </ion-chip>
        </div>
        <ion-card data-test="empty-result" v-if="!displayOptions.length" class="ion-text-center">
            <ion-card-header>
                <ion-card-title>List is empty!</ion-card-title>
            </ion-card-header>
            <ion-card-content>
                <ion-icon color="warning" size="large" :icon="warning"></ion-icon>
            </ion-card-content>
        </ion-card>
        <ion-list>
            <ion-item
                button
                :key="index"
                data-test="list-items"
                @click="onUpdate(option)" 
                v-for="(option, index) in displayOptions">
                <ion-checkbox :checked="option.isChecked" slot="start"></ion-checkbox>
                <ion-label :class="{ 'error-border' : fs?.hasErrors }"> 
                    {{ option.label }}
                </ion-label>
            </ion-item>
        </ion-list>
    </div>
</template>
<script setup lang="ts">
import {
    IonLabel,
    IonCheckbox,
    IonList,
    IonIcon,
    IonItem,
    IonInput,
    IonChip,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle
} from "@ionic/vue"
import { close, warning } from "ionicons/icons"
import { FieldState } from '@/interfaces';
import { PropType, computed, watch } from 'vue';
import { search } from '@/utils'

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

const checkedOptions = computed(() => {
    return (props.fs?.options||[]).filter((option) => option.isChecked)
})

const displayOptions = computed(()=> {
    if (props.fs?.rawValue) {
        return search(props.fs?.rawValue , props.fs?.options||[], ['label'])
    }
    return props.fs?.options||[]
})

function onUpdate(valueOption: any) {
    if (props.update) {
        const val = (props.fs?.options||[]).map((option) => {
            if (option.label === valueOption.label) {
                return {
                    ...valueOption, 
                    isChecked: valueOption.isChecked ? false: true 
                }
            }
            return option
        })
        props.update({
            rawValue: '',
            error: undefined,
            hasErrors: false,
            hasValue: val.some((v) => v.isChecked),
            formattedValue: val.join(', '),
            options: val,
            valueOption: val
        })
    }
}

watch(() => props.fs, (fs) => {
    if (fs) {
        if (!fs?.virtualKeyboard?.length && props.update) {
            props.update({
                virtualKeyboard: [
                    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'Delete','?123'],
                    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', "'", 'Unknown'],
                    ['z', 'x', 'c', 'v', 'b', 'n', 'm',',', '.', 'A-Z', 'Space']
                ],
                showVirtualKeyboard: true
            })
        }
    }
}, { immediate: true, deep: true })
</script>

<style scoped>
.input-with-border {
  border: 2px solid #ccc;
  border-radius: 10px;
  padding-left: 10px!important;
}
.error-border {
    color:#c12323;
}
ion-checkbox {
    --size: 28px!important;
}
</style>