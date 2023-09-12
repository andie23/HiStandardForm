<template>
    <div class="ion-padding" field-test-id="input-mask-field">
        <ion-grid>
            <ion-row>
                <ion-col v-for="(option, index) in fs?.options||[]" :key="index">
                    <ion-input
                        :value="`${option.value}`"
                        :inputmode="option.meta?.inputmode"
                        :type="option?.meta?.type||'text'"
                        :min="option?.meta?.min"
                        :max="option?.meta?.max"
                        :minlength="option?.meta?.minlength"
                        :maxlength="option?.meta?.maxlength"
                        :placeholder="`${option?.label||''}`"
                        :disabled="option.disabled"
                        class="ion-text-center"
                        :class="{ 
                            'error-border': fs?.hasErrors || option?.hasError,
                            'highlighted-input': !option.disabled && option?.isChecked
                        }"
                        @ionFocus="onActiveField(option)"
                        @ion-input="(e) => onUpdate(option, e.target.value)"
                    />
                    <ion-text class="ion-text-center" color="danger" v-if="option.hasError">
                        <small>{{ option.error }}</small>
                    </ion-text>
                </ion-col>
            </ion-row>
        </ion-grid>
    </div>
</template>
<script setup lang="ts">
import {
    IonText,
    IonGrid,
    IonRow,
    IonCol,
    IonInput
} from "@ionic/vue"
import { PropType, watch } from 'vue';
import { FieldState, Option } from '@/interfaces';
import { CHARACTERS_AND_NUMBERS_LO, NUMBER_PAD_LO, QWERTY_LO, FUNCTION_BUTTONS } from "@/VirtualKeyboard/KeyboardLayouts"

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

const DEFAULT_KEYBOARD_PRESETS: Record<string, any> = {
    'text': {
        primaryVirtualKeyboard: CHARACTERS_AND_NUMBERS_LO,
        secondaryVirtualKeyboard: [
            [ 'Delete' ],
            ['Clear'],
            [ 'CAPS']
        ]
    },
    'numeric': {
        primaryVirtualKeyboard: NUMBER_PAD_LO,
        secondaryVirtualKeyboard: [
            [ 'Delete' ],
            ['Clear']
        ]
    },
    'general': {
        primaryVirtualKeyboard: QWERTY_LO,
        secondaryVirtualKeyboard: FUNCTION_BUTTONS
    }
}

function onUpdate(option: Option, value: any) {
    if (props.update) {
        const options: Option[] = (props.fs?.options||[]).map((opt: Option) => {
            if (option.id === opt.id) {
                return { ...opt, value }
            }
            return {...opt}
        })
        const finalvalue = options.map(o => o.value).join(props.fs?.meta?.delimiter||'')
        props.update({
            options,
            error: undefined,
            hasErrors: false,
            rawValue: value,
            formattedValue: finalvalue,
            valueOption: {
                label: finalvalue,
                value: finalvalue
            },
            hasValue: options.every((option) => option.disabled || option.value ||false)
        })
    }
}

function onActiveField(option: Option) {
    if (props.update) {
        let primaryVirtualKeyboard: any = []
        let secondaryVirtualKeyboard: any = []
        const options: Option[] = (props.fs?.options||[]).map((opt: Option) => {
            return { ...opt, isChecked: (option?.id && option.id === opt.id) as boolean }
        })
        if (DEFAULT_KEYBOARD_PRESETS[option?.meta?.type]) {
            primaryVirtualKeyboard = DEFAULT_KEYBOARD_PRESETS[option?.meta?.type].primaryVirtualKeyboard
            secondaryVirtualKeyboard = DEFAULT_KEYBOARD_PRESETS[option?.meta?.type].secondaryVirtualKeyboard
        }
        if (option?.meta?.primaryVirtualKeyboard) {
            primaryVirtualKeyboard = option?.meta?.primaryVirtualKeyboard
        }
        if (option?.meta?.secondaryVirtualKeyboard) {
            secondaryVirtualKeyboard = option?.meta?.secondaryVirtualKeyboard
        }
        props.update({
            options,
            rawValue: option.value,
            primaryVirtualKeyboard,
            secondaryVirtualKeyboard
        })
    }
}
watch(() => props.fs?.rawValue, (value) => {
    (props.fs?.options||[])?.forEach((option) => {
        if (option.isChecked && option.value != value) {
            if (typeof option?.meta?.maxlength === 'number' && value.length > option?.meta?.maxlength) {
                return
            }
            onUpdate(option, value)
        }
    })
}, { immediate: true, deep: true })
</script>
<style scoped>
ion-input {
    border: 1px solid #bbbbbb;
    border-radius: 15px;
    font-size: 1.3rem;
}
.highlighted-input {
    color: #3880ff;
    border-bottom: 3px solid #3880ff;
}
</style>