<template>
    <div field-test-id="select-field">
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
        <ion-chip @click="fs?.buttons?.clear.action()" color="primary" v-if="fs?.formattedValue">
            {{ fs?.formattedValue }}
            <ion-icon :icon="close"></ion-icon>
        </ion-chip>
        <ion-card data-test="empty-result" v-if="!computedOptions.length" class="ion-text-center">
            <ion-card-header>
                <ion-card-title>List is empty!</ion-card-title>
            </ion-card-header>
            <ion-card-content>
                <ion-icon color="warning" size="large" :icon="warning"></ion-icon>
            </ion-card-content>
        </ion-card>
        <ion-radio-group :value="fs?.valueOption" @ion-change="(e) => onUpdate(e.detail.value)">
            <ion-item data-test="list-items"  v-for="(option, index) in computedOptions" :key="index">
                <ion-radio :class="{ 'error-border' : fs?.hasErrors }" :value="option">
                    {{ option.label }}
                </ion-radio>
            </ion-item>
        </ion-radio-group>
    </div>
</template>
<script setup lang="ts">
import {
    IonIcon,
    IonRadio,
    IonRadioGroup,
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

const computedOptions = computed(()=> {
    if (props.fs?.rawValue) {
        return search(props.fs?.rawValue , props.fs?.options||[], ['label'])
    }
    return props.fs?.options||[]
})

function onUpdate(valueOption: any) {
    if (props.update) {
        props.update({
            rawValue: '',
            error: undefined,
            hasErrors: false,
            hasValue: valueOption ? true : false,
            formattedValue: valueOption?.label||'',
            valueOption
        })
    }
}

watch(() => props.fs, (fs) => {
    if (fs && !fs?.virtualKeyboard?.length && props.update) {
        props.update({
            virtualKeyboard: [
                ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'Delete','?123'],
                ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', "'", 'Unknown'],
                ['z', 'x', 'c', 'v', 'b', 'n', 'm',',', '.', 'A-Z', 'Space']
            ],
            showVirtualKeyboard: true
        })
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
</style>