<template>
  <table>
    <tr v-for="(row, rowIndex) in keyboardLayout" :key="rowIndex">
      <td style="padding:2px;" v-for="(btnKey, btnIndex) in row" :key="`btn-${btnIndex}`">
        <ion-button
            v-if="btnKey"
            @click="onKeypress(btnKey)"
            :color="`${fs?.virtualKeyboardLayoutSymbol}`.toLowerCase() === btnKey.toLowerCase() ? 'success' : undefined"
            :disabled="`${fs?.virtualKeyboardLayoutSymbol}`.toLowerCase() === btnKey.toLowerCase()"
            mode="ios"
            :class="{
                [`btn-${btnKey}`]: true,
                'fixed': keySize ==='fixed',
                'variable': keySize === 'variable'
            }">
            <span v-if="useUpperCase">
                {{ btnKey.toUpperCase() }}
            </span>
            <span v-else>
                {{ btnKey }}
            </span>
        </ion-button>
      </td>
    </tr>
  </table>
</template>
<script setup lang="ts">
import { IonButton } from "@ionic/vue"
import { PropType } from 'vue';
import { FieldState } from '@/interfaces';
import DefaultKeyLayout from "./KeyboardLayouts"

const props = defineProps({
    keyboardLayout: {
        type: Object as PropType<Array<string[]>>,
        required: true
    },
    useUpperCase: {
        type: Boolean
    },
    fs: {
        type: Object as PropType<FieldState>,
        required: true
    },
    update: {
        type: Function,
        required: true
    },
    keySize: {
        type: Object as PropType<'variable'|'fixed'>,
        required: true   
    }
})

function handleKey(newInput: string, accumulator: string): string {
    let output = accumulator
    if (props.fs.capsLockActivatedVirtualKeyboard) {
        newInput = newInput.toUpperCase()
    } else {
        newInput = newInput.toLowerCase()
    }
    if (newInput.match(/enter/i)) {
        return `${output}\r\n`
    }
    if (newInput.match(/clear/i)) {
        return ''
    } else if (newInput.match(/delete|del/i)) {
        // Override Unknown text with new input
        if (output.match(/unknown/i) || output.match(/n\/a/i)) {
            output = ''
        } else {
            output = output.substring(0, output.length - 1)
        }
    } else if (newInput.match(/space/i)) {
        output = `${accumulator} `
    } else if (newInput.match(/unknown/i)) {
        output = 'Unknown'
    } else if (newInput.match(/n\/a/i)) {
        output = 'N/A'
    } else {
        // Override Unknown text with new input
        if (output.match(/unknown/i) || output.match(/n\/a/i)) {
            output = newInput
        } else {
            output = `${accumulator}${newInput}`
        }
    }
    return output
}

function onKeypress(key: string) {
    const layoutKey = Object.keys(DefaultKeyLayout).reduce((defaultLayoutName: any, layoutName: string) => {
        if (layoutName.toLowerCase() === key.toLowerCase()) {
            return layoutName
        }
        return defaultLayoutName
    }, '')
    if (layoutKey) {
        return props.update({
            virtualKeyboardLayoutSymbol: layoutKey,
            primaryVirtualKeyboard: DefaultKeyLayout[layoutKey] || props.fs.primaryVirtualKeyboard
        })
    }

    // toggle caps lock
    if (key==='CAPS') {
        return props.update({
            capsLockActivatedVirtualKeyboard: props.fs.capsLockActivatedVirtualKeyboard ? false : true
        })
    }

    props.update({
        rawValue: handleKey(`${key}`, `${props.fs?.rawValue||''}`)
    })
}
</script>
<style scoped>
.fixed {
    font-size:1.8rem; 
    width:58px;
    height:58px;
    font-weight: bold!important;
}
.variable {
    font-size:1.2rem; 
    width: 134px;
    height:58px;
    font-weight: bold!important;
}
</style>