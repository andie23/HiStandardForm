<template>
    <div field-test-id="select-field">
        <ion-item lines="none">
            <ion-input
                :debounce="550"
                ref="inputFilter"
                data-test="select-filter"
                class="input-with-border"
                :value="fs?.meta?.filter"
                :placeholder="fs?.meta?.placeholder||'Search list'"
                :type="fs?.meta?.type||'text'"
                :min="fs?.meta?.min"
                :max="fs?.meta?.max"
                :minlength="fs?.meta?.minlength"
                :maxlength="fs?.meta?.maxlength"
                @ion-input="(e) => {
                    if (props.update) {
                        props.update({
                            meta: {
                                ...(fs?.meta||{}),
                                filter: e.detail.value
                            }
                        })
                    }
                }"/>
        </ion-item>
        <ion-chip @click="fs?.buttons?.clear.action()" color="primary" v-if="fs?.rawValue">
            {{ fs?.rawValue }}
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
                <ion-radio
                    :class="{ 'error-border' : fs?.hasErrors }"
                    class="ion-padding" 
                    style="width:50px;height:50px;"
                    :value="option">
                </ion-radio>
                <ion-label class="ion-text-wrap">
                    {{ option.label }}
                </ion-label>
            </ion-item>
        </ion-radio-group>
    </div>
</template>
<script setup lang="ts">
import {
    IonIcon,
    IonRadio,
    IonRadioGroup,
    IonLabel,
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
import { PropType, computed } from 'vue';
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
    if (props.fs?.meta?.filter) {
        return search(props.fs?.meta?.filter , props.fs?.options||[], ['label'])
    }
    return props.fs?.options||[]
})

function onUpdate(valueOption: any) {
    if (props.update) {
        props.update({
            error: undefined,
            hasErrors: false,
            hasValue: valueOption ? true : false,
            rawValue: valueOption?.label || '',
            formattedValue: valueOption?.label||'',
            valueOption,
            meta: {
                ...(props.fs?.meta||{}),
                filter: ''
            }
        })
    }
}
</script>

<style scoped>
.input-with-border {
  border: 2px solid #ccc;
  border-radius: 10px;
  padding-left: 10px!important;
}
.error-border {
    border-radius: 20px;
    border: 2px solid #ff1d1d;
}
</style>