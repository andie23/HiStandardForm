<template>
    <div class="view-port-card" field-test-id="multiple-select-field">
        <ion-item lines="none">
            <ion-input
                :debounce="250"
                data-test="select-filter"
                class="text-input-box"
                :value="fs?.rawValue"
                :placeholder="fs?.meta?.placeholder||'Search'"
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
        <div v-if="(fs?.valueOptions||[]).length">
            <ion-chip
                :key="index"
                @click="onUpdate(option)"
                v-for="(option, index) in fs?.valueOptions"
                color="primary">
                {{ option.label }}
                <ion-icon :icon="close"></ion-icon>
            </ion-chip>
        </div>
        <ion-card data-test="empty-result" v-if="!displayOptions.length" class="ion-text-center">
            <ion-card-header>
                <ion-card-title>No search results for "{{ fs?.rawValue || 'N/A' }}"</ion-card-title>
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
import { QWERTY_LO, FUNCTION_BUTTONS } from "@/VirtualKeyboard/KeyboardLayouts"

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

const displayOptions = computed(()=> {
    if (props.fs?.rawValue) {
        return search(props.fs?.rawValue , props.fs?.options||[], ['label'])
    }
    return props.fs?.options||[]
})

function onUpdate(valueOption: any, force: boolean|null=null) {
    if (props.update) {
        const val = (props.fs?.options||[]).map((option) => {
            if (option.label === valueOption.label) {
                if (typeof force === 'boolean') {
                    valueOption.isChecked = force
                } else {
                    valueOption.isChecked = valueOption.isChecked ? false: true
                }
                return valueOption
            }
            return option
        })
        props.update({
            rawValue: '',
            options: val,
            error: undefined,
            hasErrors: false,
            valueOptions: val.filter(o => o.isChecked),
            formattedValue: val.map((option) => option.label).join(', '),
            hasValue: val.some((v) => v.isChecked)
        })
    }
}

watch(() => props.fs, (fs) => {
    if (!fs?.primaryVirtualKeyboard?.length && props.update) {
        props.update({
            buttons: {
                ...fs?.buttons,
                selectAll: {
                    index: 2,
                    visible: true,
                    slot: "start",
                    name: "Select all",
                    action: () => {
                        if (props.update) displayOptions.value.forEach((o) => onUpdate(o, true))
                    }
                }
            },
            virtualKeyboardLayoutSymbol: 'Qwerty',
            primaryVirtualKeyboard: QWERTY_LO,
            secondaryVirtualKeyboard: FUNCTION_BUTTONS
        })
    }
}, { immediate: true, deep: true })
</script>

<style scoped>
ion-checkbox {
    --size: 28px!important;
}
</style>