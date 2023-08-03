<template>
    <div>
        <ion-img 
            :class="{'error-border': fs?.hasErrors}" 
            class="centered ion-padding" 
            style="width: 25vw;" 
            src="/assets/barcode.svg">
        </ion-img>
        <p>
            <ion-input
                id="barcode-input"
                :value="fs?.rawValue"
                placeholder="Barcode text"
                style="width:75vw!important"
                :class="{'error-text': fs?.hasErrors}"
                @ion-input="(e) => onUpdate(e.target.value)"
                class="ion-padding centered ion-text-center text-input-box"
            />
        </p>
        <center>
            <ion-button mode="ios" @click="scanWithCamera" :color="fs?.hasErrors ? 'danger' : 'light'">
                Scan with camera
            </ion-button>
        </center>
    </div>
</template>
<script setup lang="ts">
import {
    IonImg,
    IonInput,
    IonButton
} from "@ionic/vue"
import { FieldState } from "@/interfaces";
import { PropType, onMounted, onUnmounted, ref, watch } from "vue";
import { BarcodeScanner } from '@ionic-native/barcode-scanner';
import { toast } from "@/utils";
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

const bufferTimeout = ref()
const barcodeDataBuffer = ref('')

function onUpdate(value: any) {
    if (props.update) {
        const val = sanitizeBarcodeInput(value)
        props.update({
            error: undefined,
            hasErrors: false,
            rawValue: val,
            hasValue: val ? true : false,
            formattedValue: val,
            valueOption: {
                label: val,
                value: val
            }
        })
    }
}

function sanitizeBarcodeInput(input: string) {
    return `${input}`.replace(/shift|\$/gi, '')
}

function scanWithCamera() {
    BarcodeScanner.scan()
        .then(data => onUpdate(data.text))
        .catch(() => toast('Unable to open camera', 'warning'))
}

function physicalScannerEventHandler(event: any) {
    clearTimeout(bufferTimeout.value)
    if (/tab|escape|delete|capslock|control/i.test(event.key)) {
        barcodeDataBuffer.value = ''
    } else if (/\$/gi.test(event.key)) {
        onUpdate(barcodeDataBuffer.value)
        barcodeDataBuffer.value = ''
    } else {
        barcodeDataBuffer.value += event.key
    }
    bufferTimeout.value = setTimeout(() => barcodeDataBuffer.value = '', 50);
}

onMounted(() => {
    document.addEventListener('keydown', physicalScannerEventHandler)
})

onUnmounted(() => {
    document.removeEventListener('keydown', physicalScannerEventHandler);
})

watch(() => props.fs, (fs) => {
    if (fs) {
        if (!fs?.meta?.initiated && props.update) {
            props.update({
                showVirtualKeyboard: false,
                virtualKeyboardLayoutSymbol: 'Qwerty',
                primaryVirtualKeyboard: QWERTY_LO,
                secondaryVirtualKeyboard: FUNCTION_BUTTONS,
                meta: {
                    ...(fs.meta||{}),
                    initiated: true
                }
            })
        }
        if (fs.rawValue != fs.valueOption?.label) onUpdate(fs.rawValue)
    }
}, { immediate: true, deep: true })
</script>
<style scoped>
.centered {
    margin: 0px auto;
}
</style>