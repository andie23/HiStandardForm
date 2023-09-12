<template>
    <ion-page>
        <!--Start of form navigation options-->
        <ion-menu menu-id="app-menu" content-id="main-content" type="reveal">
            <ion-header>
                <ion-toolbar>
                    <ion-title> History </ion-title>        
                </ion-toolbar>
            </ion-header>
            <ion-content>
                <ion-list>
                    <ion-item
                        :detail="true"
                        class="hydrated"
                        :disabled="activeField?.index === field?.index"
                        v-for="(field, i) in navigationFields" :key="i"
                        @click="onTeleport(field)">
                        <ion-label 
                            :color="field.hasErrors ? 'danger' : ''" 
                            :data-test="field.hasErrors ? 'side-menu-highlighted-error-field' :''">
                            {{ `${i + 1}. ${field.helpText}` }} <ion-text v-if="field.isRequired">*</ion-text> :
                            <small>{{ field.formattedValue||'(Empty)' }}</small>
                        </ion-label>
                    </ion-item>
                </ion-list>
            </ion-content>
        </ion-menu>
        <!--End of Form Navigation options-->
        <ion-header>
            <ion-toolbar>
                <!--Form navigation trigger-->
                <ion-buttons slot="start">
                    <ion-menu-button/>
                </ion-buttons>
                <!--Title sections-->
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
                <!--Shows current form label-->
                <ion-chip style="font-size:1.4rem;" color="success" v-if="formLabel" slot="end">
                    {{ formLabel }}
                </ion-chip>
                <!-- Form configuration options are done here!-->
                <ion-button slot="end" fill="clear" color="dark" id="nav-trigger">
                    <ion-icon :icon="ellipsisVertical"></ion-icon>
                </ion-button>
                <ion-popover trigger="nav-trigger" triggerAction="click">
                    <ion-content>
                        <ion-list>
                           <ion-item v-if="activeField">
                               <ion-label>Show keyboard (All)</ion-label>
                               <ion-checkbox v-model="enableKeyboard"/>
                           </ion-item>
                           <ion-item v-if="activeField && activeField?.primaryVirtualKeyboard?.length">
                               <ion-label>Keyboard (Current page)</ion-label>
                               <ion-checkbox :disabled="!enableKeyboard" v-model="activeField.showVirtualKeyboard"/>
                           </ion-item>
                           <ion-item button @click="setForm(fields)">
                                <ion-label color="danger">Reset form</ion-label>
                           </ion-item>
                        </ion-list>
                    </ion-content>
                </ion-popover>
                <!--End of form configuration components-->
            </ion-toolbar>
        </ion-header>
        <ion-content id="main-content">
            <ion-progress-bar v-if="activeField?.isLoading" type="indeterminate"/>
            <div v-if="activeField && activeField.type">
                <transition :name="transitionAnimationName">
                    <component
                        data-test="form-element"
                        :is="componentField"
                        :fs="activeField"
                        :key="activeField?.id||activeField?.index||'-1'"
                        :update="onUpdate">
                    </component>
                </transition>
            </div>
        </ion-content>
        <ion-footer>
            <ion-toolbar 
                color="light" 
                style="padding: 3px;"
                v-if="enableKeyboard && activeField?.primaryVirtualKeyboard?.length && activeField.virtualKeyboardEnabled && activeField.showVirtualKeyboard">
                <keyboard-component
                    slot="start"
                    :keyboard-layout="activeField.primaryVirtualKeyboard||[]"
                    :useUpperCase="activeField?.capsLockActivatedVirtualKeyboard||false"
                    :fs="activeField"
                    :update="onUpdate"
                    keySize="fixed"
                />
                <keyboard-component
                    v-if="activeField?.secondaryVirtualKeyboard?.length"
                    :keyboard-layout="activeField.secondaryVirtualKeyboard||[]"
                    :fs="activeField"
                    :update="onUpdate"
                    slot="end"
                    keySize="variable"
                />
            </ion-toolbar>
            <ion-toolbar color="dark" data-test="footer">
                <ion-button
                    mode="ios"
                    data-test="button"
                    :data-test-id="`${btn?.id}-button`"
                    v-for="(btn, index) in activeFieldButtons"
                    @click="() => onBtnAction(btn)"
                    :color="btn?.color||'primary'"
                    :disabled="btn?.disabled"
                    :slot="btn?.slot||'end'"
                    :key="index">
                    {{ btn?.name }}
                </ion-button>
            </ion-toolbar>
        </ion-footer>
    </ion-page>
</template>

<script lang="ts" setup>
import {
    IonIcon,
    IonProgressBar,
    IonLabel,
    IonCheckbox,
    IonButtons,
    IonMenuButton,
    IonMenu,
    IonList,
    IonItem,
    IonText,
    IonPage,
    IonToolbar,
    IonHeader,
    IonTitle,
    IonContent,
    IonFooter,
    IonButton,
    IonChip,
    IonPopover,
    menuController
} from "@ionic/vue"
import {
    ellipsisVertical
} from "ionicons/icons"
import fieldsComponents from "./fields/FieldIndex"
import { PropType, computed, defineAsyncComponent, ref, watch } from 'vue';
import { FieldState, FieldEvent, TouchFieldV2, TouchButton } from './interfaces';
import KeyboardComponent from "@/VirtualKeyboard/KeyboardComponent.vue";
import { toast } from "@/utils"
import FormPreloader from "./components/FormPreloader.vue";
import './theme/custom-theme.css'

const props = defineProps({
    formLabel: String,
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

const transitionAnimationName = ref<'slide'|'slide-right'>('slide')

const enableKeyboard = ref<boolean>(true)

/**
 * Defines async components
 */
const formComponentDefinitions: Record<string, any> = Object.keys(fieldsComponents)
    .reduce((comp: any, key: string) => {
        comp[key] = defineAsyncComponent({
            loader: () => import( /* webpackChunkName: "TouchFormElement"*/`@/fields/${fieldsComponents[key]}`),
            loadingComponent: FormPreloader,
            delay: 150,
            timeout: 50000
        })
        return comp
    }, {})

/**
 * Returns an array of fields that are available
 */
const navigationFields = computed(() => {
    return Object.keys(allFields.value||{}).map((k) => allFields.value[k])
        .filter((f: FieldState) => f.available)
})

const componentField = computed(() => formComponentDefinitions[activeField.value?.type||''])

// Keep a reference of the active field
const fieldID = ref('')

// Keeps state for all fields
const allFields = ref<Record<string, FieldState>>({})

// Keeps a state of the active field on display
const activeField = computed(() => allFields.value[fieldID.value])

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
        hasErrors: false,
        hasValue: false,
        meta: field.meta,
        capsLockActivatedVirtualKeyboard: false,
        available: field.condition ? false : true,
        primaryVirtualKeyboard: field.primaryVirtualKeyboard||[],
        secondaryVirtualKeyboard: field.secondaryVirtualKeyboard||[],
        virtualKeyboardEnabled: true,
        showVirtualKeyboard: true,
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
        writeToActiveField({...defaults(activeField.value?.index||-1, activeField.value._field), available: true})
        mountField(activeField.value)
    }
}

/**
 * Checks and runs a field's initialization hook
 * @param fs
 */
async function onInitField(fs: FieldState) {
    if (!fs.initiated) {
        return {
            ...(await onEvent('init', fs)), initiated: true
        }
    }
    return fs
}

/**
 * Handles field events and returns an updated state and allFIelds
 * @param event 
 * @param fs 
 */
async function onEvent(event: FieldEvent, fs: FieldState, detail:any=null): Promise<FieldState> {
    let fieldState = {...fs}
    if (fieldState._field.onEvent) {
        const output = (await fieldState._field.onEvent({
            detail,
            fs: fieldState,
            state: event,
            allFields: {...allFields.value||{}},
        }))||{}
        fieldState = { ...fieldState, ...(output?.fs||{}) }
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
    
    fs = {...(await onEvent('onload', fs)), available: true}

    fieldID.value = fs.id||''

    writeToActiveField(fs)

    if (!fs.options?.length && fs._field.options) {
        const options = fs._field.options(fs, allFields.value)
        if (options instanceof Promise) {
            writeToActiveField({...fs, isLoading: true})
            options.then((data: any) => writeToActiveField({
                ...fs, 
                options: data, 
                isLoading: false
            })).catch(() => writeToActiveField({
                ...fs, 
                isLoading: false
            }))
        } else {
            writeToActiveField({
                ...fs, 
                options 
            })
        }
    }
    if (fs.hasErrors) toast('This field has an error, please check the form', 'warning')
}

/**
 * Runs field validations and returns a status object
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

    return { ok: true, fs }
}

/**
 * Hook that executes before the next field is loaded
 * @param field 
 */
async function beforeNext(field: FieldState) {
    const fs = {...field, ...(await onEvent('beforeNext', field))}
    return {
        fs, ok: typeof fs.canNext === 'boolean' ? fs.canNext : true
    }
}

async function resolveComputedValues() {
    const computedData: Record<string, any> = {}
    for (const id in allFields.value) {
        const fs = allFields.value[id]
        if (typeof fs._field.computedValue === 'function') {
            computedData[id] = await fs._field.computedValue(fs, allFields.value)
            allFields.value[id].computedValue = computedData[id]
        }
    }
    return computedData
}

/**
 * Hook that is triggered when form entry is complete
*/
async function finish() {
    let invalidFieldToFixFirst: FieldState|null = null
    // Run all validations at once just to be sure
    for (const index in allFields.value) {
        const field = allFields.value[index]
        if (!field.available) return // Skip all fields which are not available
        const status = await validateField(field)
        allFields.value[index] = status.fs
        if (!status.ok && !invalidFieldToFixFirst) {
            invalidFieldToFixFirst = status.fs
        } 
    }
    // Navigate to the first known field which has the error
    if (invalidFieldToFixFirst) {
        menuController.open('app-menu')
        return toast(`Field "${invalidFieldToFixFirst.helpText}" has an unresolved error! Please fix`, 'danger')
    }
    if (typeof props.onFinish === 'function') {
        try {
            const computedData = await resolveComputedValues()
            await props.onFinish(allFields.value, computedData)
        } catch (e) {
            toast('Failed to save form', 'danger')
        }
    }
}

/**
 * Runs validations before teleporting to another field 
 */

 async function onTeleport(field: FieldState) {
    if ((await onValidateActiveField())) mountField(field)
 }


/**
 * Runs validation code and before next actions
 */
async function onValidateActiveField() {
    if (activeField.value) {
        const validationStatus = await validateField(activeField.value)
        writeToActiveField(validationStatus.fs)
        if (!validationStatus.ok) {
            toast("An error has occured! Check form for additional information", 'danger')
            return false
        }
        const beforeNextStatus = await beforeNext(activeField.value)
        writeToActiveField(beforeNextStatus.fs)
        return beforeNextStatus.ok
    }
    return true
} 

/**
 * Goes to the next field otherwise it finishes when at the end of the chain
*/
async function next() {
    let curIndex = 0
    transitionAnimationName.value = 'slide-right'
    if (activeField.value) {
        curIndex = (activeField.value||{}).index||0
        if (!(await onValidateActiveField())) return
    }
    for(const id in allFields.value) {
        const index = allFields.value[id].index||0
        if (activeField.value && index <= curIndex) continue
        allFields.value[id] = await onInitField(allFields.value[id])
        if (typeof allFields.value[id]._field?.condition === 'function') {
            allFields.value[id] = await onEvent('onCondition', allFields.value[id])
            const condition: any = allFields.value[id]._field.condition
            allFields.value[id].available = (await condition(allFields.value))||false
        } else {
            allFields.value[id].available = true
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
        await btn.action(activeField.value, allFields.value||{})
        await onEvent('onButtonAction', activeField.value, btn)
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
    transitionAnimationName.value = 'slide'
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

function writeToActiveField(fs: FieldState) {
    if (fieldID.value === fs?.id) allFields.value[fieldID.value] = fs
}

/**
 * Updates an active field's state
*/
async function onUpdate(fs: FieldState) {
    writeToActiveField((await onEvent('onUpdate', {...activeField.value, ...fs})))
}

function setForm(fields: TouchFieldV2[]) {
    fieldID.value = ''
    initForm(fields)
    next()
}

/**
 * Detect new fields through the props and reset the form
 */
watch(()=> props.fields, (fields) => {
    if (fields) setForm(fields)
}, { deep: true, immediate: true })
</script>
<style scoped>
/* Define the CSS classes for the transition animation */
.slide-enter-active, .slide-leave-active {
  transition: transform 0.4s cubic-bezier(0.5, 0, 0, 1);
}

.slide-enter {
  transform: translateX(-100%);
}

.slide-leave-to {
  transform: translateX(100%);
}

.slide-right-enter-active, .slide-right-leave-active {
  transition: transform 0.4s cubic-bezier(0.5, 0, 0, 1);
}

.slide-right-enter {
  transform: translateX(100%);
}

.slide-right-leave-to {
  transform: translateX(-100%);
}

.slide-element {
  position: relative;
}
</style>