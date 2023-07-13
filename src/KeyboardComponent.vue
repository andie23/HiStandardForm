<template>
  <table>
    <tr v-for="(row, rowIndex) in fs.virtualKeyboard" :key="rowIndex">
      <td style="padding: 2px;" v-for="(btnKey, btnIndex) in row" :key="`btn-${btnIndex}`">
        <ion-button
            v-if="btnKey"
            :class="`btn-${btnKey}`"
            style="font-size:1.6rem; width:58px;height:58px;font-weight: bold!important;"
            @click="onKeypress(btnKey)">
            {{ btnKey }}
        </ion-button>
      </td>
    </tr>
  </table>
</template>
<script setup lang="ts">
import { IonButton } from "@ionic/vue"
import { PropType } from 'vue';
import { FieldState } from './interfaces';

const props = defineProps({
    fs : {
        type: Object as PropType<FieldState>,
        required: true
    },
    update: {
        type: Function,
        required: true
    }
})

function handleKey(newInput: string, accumulator: string, casing?: 'lowercase' | 'uppercase'): string {
    let output = accumulator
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
    if (typeof output === 'string' && output) {
        switch (casing) {
            case 'lowercase':
                output = output.toLowerCase()
                break;
            case 'uppercase':
                output = output.toUpperCase()
                break;
            default:
                output = output.charAt(0).toUpperCase() + output.slice(1)
                break;
        }
    }
    return output
}

function onKeypress(key: string) {
  props.update({
    rawValue: handleKey(`${key}`, `${props.fs?.rawValue||''}`)
  })
}
</script>
<style scoped>
.btn-Unknown, .btn-Space, .btn-Delete {
  width: 170px!important;
}
</style>