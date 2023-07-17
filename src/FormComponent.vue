<template>
    <ion-page>
        <ion-header>
            <ion-toolbar>
                <ion-title :color="activeField?.hasErrors ? 'danger' : ''" data-test="header">
                    {{ activeField?.helpText||'-' }}
                    <ion-text v-if="activeField?.isRequired" color="danger">
                        *
                    </ion-text>
                    <ion-chip
                        data-test="error-message"
                        color="danger"
                        v-if="activeField?.hasErrors||false">
                        {{ activeField.error }}
                    </ion-chip>
                </ion-title>
            </ion-toolbar>
        </ion-header>
        <ion-content>
            <div class="ion-padding" v-if="activeField && activeField.type">
                <component
                    data-test="form-element"
                    :is="componentField"
                    :fs="activeField"
                    :key="activeField.id||activeField.index||'-1'"
                    :update="onUpdate">
                </component>
            </div>
        </ion-content>
        <ion-footer>
            <ion-toolbar style="padding: 8px;" v-if="activeField && activeField.showVirtualKeyboard">
                <keyboard-component 
                    :fs="activeField" 
                    :update="onUpdate"
                    v-if="activeField.virtualKeyboard?.length" 
                />
            </ion-toolbar>
            <ion-toolbar color="dark" data-test="footer">
                <ion-button
                    data-test="button"
                    :data-test-id="`${btn.id}-button`"
                    v-for="(btn, index) in activeFieldButtons"
                    @click="() => onBtnAction(btn)"
                    :color="btn.color||'primary'"
                    :disabled="btn.disabled"
                    :slot="btn.slot||'end'"
                    :key="index">
                    {{ btn.name }}
                </ion-button>
            </ion-toolbar>
        </ion-footer>
    </ion-page>
</template>

<script lang="ts" setup>
import {
    IonText,
    IonPage,
    IonToolbar,
    IonHeader,
    IonTitle,
    IonContent,
    IonFooter,
    IonButton,
    IonChip
} from "@ionic/vue"
import fieldsComponents from "./fields/FieldIndex"
import { PropType, computed, defineAsyncComponent, ref, watch } from 'vue';
import { FieldState, FieldEvent, TouchFieldV2, TouchButton } from './interfaces';
import KeyboardComponent from "./KeyboardComponent.vue";

const props = defineProps({
    fields: {
        type: Object as PropType<TouchFieldV2[]>,
        required: true
    },
    onCancel: {
        type: Function
    },
    onFinish: {
        type: Function,
        required: true
    }
})

const formComponentDefinitions: Record<string, any> = Object.keys(fieldsComponents)
    .reduce((comp: any, key: string) => {
        comp[key] = defineAsyncComponent(() => import(`@/fields/${fieldsComponents[key]}`))
        return comp
    }, {})

const componentField = computed(() => formComponentDefinitions[activeField.value?.type||''])

// Keeps state for all fields
const allFields = ref<Record<string, FieldState>>({})

// Keeps a state of the active field on display
const activeField = ref<FieldState>()

// Manages state of active buttons including sorting and showing them
const activeFieldButtons = computed(() => {
    const buttons: Record<string, TouchButton> = activeField.value?.buttons||{}
    return Object.keys(buttons)
        .map(id => {
            let button = { id, ...buttons[id] }
            if (button.onRender) {
                const out = button.onRender(button)
                button = { ...button, ...out }
            }
            return button
        })
        .filter(btn => btn.visible)
        .sort((a, b) => a.index - b.index)
})

function defaults(index: number, field: TouchFieldV2) : FieldState {
    return {
        index,
        error: '',
        id: field.id,
        _field: field,
        proxyID: field.proxyID,
        helpText: field.helpText,
        initiated: false,
        isRequired: true,
        available: true,
        hasErrors: false,
        hasValue: false,
        meta: field.meta,
        virtualKeyboardBuffer: [],
        virtualKeyboard: field.virtualKeyboard||[],
        showVirtualKeyboard: false,
        type: typeof field.type === 'function' ? field.id as any : field.type,
        buttons: {
            'mount': {
                index: -1000,
                visible: false,
                name: "Mounts a field",
                action: (f, a, mountingField) => {
                    if (a![mountingField]) mountField(a![mountingField])
                }
            },
            'cancel': {
                index: -2000,
                name: "Cancel",
                color: "danger",
                visible: true,
                slot: 'start',
                disabled: false,
                action: () => { 
                    cancel()
                },
                onRender: () => ({ disabled: typeof props.onCancel != 'function' }),
            },
            'clear': {
                index: 2001,
                name: "Clear",
                color: "warning",
                visible: true,
                slot: 'end',
                disabled: false,
                action: () => { 
                    clear()
                }
            },
            'back': {
                index: 2002,
                name: "Back",
                color: "primary",
                visible: true,
                slot: 'end',
                disabled: false,
                onRender: () => {
                    const hasAvailableFields = Object.keys(allFields.value)
                        .map(k => allFields.value[k])
                        .sort((a: FieldState, b: FieldState) => (a?.index||0) - (b?.index||0))
                        .filter((fs: any) => fs.index < (activeField.value?.index||0))
                        .some((fs: any) => fs.available)
                    return { disabled : !hasAvailableFields }
                },
                action: () => { 
                    back()
                }
            },
            'next': {
                index: 2003,
                name: "Next",
                color: "success",
                visible: true,
                slot: 'end',
                disabled: false,
                action: () => {
                    next()
                }
            }, ...(field.buttons||{}),
        },
        ...(field.preset ? field.preset() : {}) // Use defined presets to override default values
    }
}

/**
 * Initiates allFields by assigning them a default state
*/
async function initForm(fields: TouchFieldV2[]) {
    allFields.value = {}
    for(const index in fields) {
        const field = fields[index]
        allFields.value[field.id] = defaults(parseInt(index), field)
        // initialize default state for proxyID with the first instance having that ID
        if (field.proxyID && !allFields.value[field.proxyID]) {
           allFields.value[field.proxyID] = allFields.value[field.id]
        }
        if (typeof field.type === 'function') {
            formComponentDefinitions[field.id] = field.type()
        }
    }
}

/**
 * Clears active field's content
*/
async function clear() {
    if (activeField.value) {
        await onEvent('onClear', activeField.value)
        activeField.value = defaults(activeField.value?.index||-1, activeField.value._field)
        mountField(activeField.value)
    }
}

/**
 * Checks and runs a field's initialization hook
 * @param fs
 */
async function onInitField(fs: FieldState) {
    let nextField = { ...fs }
    if (!nextField.initiated) {
        nextField = await onEvent('init', nextField)
        if (nextField._field.init) {
            nextField = { ...nextField, ...(await nextField._field.init(allFields.value||{})) }
        }
        nextField.initiated = true
    }
    return nextField
}

/**
 * Handles field events and returns an updated state and allFIelds
 * @param event 
 * @param fs 
 */
async function onEvent(event: FieldEvent, fs: FieldState): Promise<FieldState> {
    const data = allFields.value||{}
    let fieldState = {...fs}
    if (fieldState._field.onEvent) {
        const output: any = (await fieldState._field.onEvent(event, fs, data))||{}
        fieldState = { ...fs, ...(output?.activeField||{}) }
        allFields.value = { ...allFields.value, ...(output?.allFields||{})}
    }
    return fieldState
}

/**
 * Sets a new active field
*/
async function mountField(newField: FieldState) {
    let fs = { ...newField }
    fs = await onInitField(fs)
    if (fs._field.isRequired) {
        fs.isRequired = await fs._field.isRequired(fs, allFields.value||{})
    }
    if (!fs.options?.length && fs._field.options) {
        fs.options = await fs._field.options(fs, allFields.value)
    }
    activeField.value = await onEvent('onload', fs)
}

/**
 * Runs
 */
async function validateField(field: FieldState) {
    let fs = { ...field }

    fs = await onEvent('onValidation', fs)

    if (fs.isRequired && !fs.hasValue) {
        return { ok: false, fs: {...fs, hasErrors: true, error: "Required data is missing"} }
    }

    if (fs._field.validation) {
        const status = await fs._field.validation(fs, allFields.value||{})
        if (status) return { ok: false, fs: {...fs, hasErrors: true, error: status} }
    }

    fs = await onEvent('beforeNext', fs)

    if (fs._field.beforeNext) {
        fs = {...fs, ...(await fs._field.beforeNext(fs, allFields.value||{}))}
        if (typeof fs.canNext === 'boolean' && !fs.canNext) {
            return { ok: false, fs }
        }
    }

    return { ok: true, fs }
}

/**
 * Hook that is triggered when form entry is complete
*/
function finish() {
    if (typeof props.onFinish === 'function') {
        props.onFinish(allFields.value)
    }
}

/**
 * Goes to the next field otherwise it finishes when at the end of the chain
*/
async function next() {
    let curIndex = 0
    if (activeField.value) {
        curIndex = (activeField.value||{}).index||0
        const status = await validateField(activeField.value)
        activeField.value = status.fs
        if (!status.ok) return
    }
    for(const id in allFields.value) {
        const index = allFields.value[id].index||0
        if (activeField.value && index <= curIndex) continue
        allFields.value[id] = await onInitField(allFields.value[id])
        if (typeof allFields.value[id]._field?.condition === 'function') {
            allFields.value[id] = await onEvent('onCondition', allFields.value[id])
            const condition: any = allFields.value[id]._field.condition
            allFields.value[id].available = (await condition(allFields.value))||false
        }
        if (allFields.value[id].available) {
            return mountField(allFields.value[id])
        }
    }
    finish()
}

/**
 * Event handler that runs when any form button is clicked
 * @param btn 
*/
async function onBtnAction(btn: TouchButton) {
    if (activeField.value) {
        const updatedFields = await btn.action(activeField.value, allFields.value||{})
        if (updatedFields != undefined) {
            activeField.value = { ...activeField.value, ...(updatedFields.fieldState||{})}
            allFields.value = {...allFields.value, ...(updatedFields.allFields||{})}
        }
    }
}

/**
 * Cancel action based on configured prop
*/
function cancel() {
    if (typeof props.onCancel === 'function') props.onCancel()
}

/**
 * Goes to the previous field in the chain
*/
function back() {
    const startingIndex = activeField.value?.index||0
    const fields = Object.keys(allFields.value)
    for (let i=startingIndex; i >= 0; --i) {
        if (startingIndex === i) continue
        const id = fields[i]
        if (allFields.value[id].available) {
            return mountField(allFields.value[id])
        }
    }
}

/**
 * Updates an active field's state
*/
async function onUpdate(fs: FieldState) {
    activeField.value = await onEvent('onUpdate', {...activeField.value, ...fs})
}

/**
 * Detect new fields through the props and reset the form
 */
watch(()=> props.fields, (fields) => {
    if (fields) {
        activeField.value = undefined
        initForm(fields)
        next()
    }
}, { deep: true, immediate: true })

/**
 * Watcher synchronizes activeField data with allFieldData when value changes
 */
watch(activeField, (field) => {
    if (field && allFields.value) {
        allFields.value[field.id||''] = field
        if (field.proxyID) allFields.value[field.proxyID] = field
    }
}, { deep: true })
</script>
