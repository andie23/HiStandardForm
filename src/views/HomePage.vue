<template>
  <ion-page>
    <TouchForm
      :onFinish="() => {
        console.log('ariba')
      }"
      :fields="fields"
    ></TouchForm>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from '@ionic/vue';
import TouchForm from "../FormComponent.vue"
import { TouchFieldV2 } from '@/interfaces';
import { defineAsyncComponent } from 'vue';

const fields: TouchFieldV2[] = [
  {
    id: 'calendar_selection',
    helpText: "Select date",
    type: 'Calendar'
  },
  {
    id: 'multiple_select',
    helpText: "Select multiple things",
    type: 'MultipleSelect',
    options: () => {
      return [
        { label: "First thing", value: 1 },
        { label: "Second thing", value: 2 },
        { label: "Third thing", value: 3 },
        { label: "Fourth thing", value: 4 }
      ]
    }
  },
  {
    id: 'numbers_only',
    helpText: "Numbers only",
    type: 'Number'
  },
  {
    id: 'custom_component',
    helpText: "CUstom component",
    isRequired: () => false,
    type: () => defineAsyncComponent(() => import('@/fields/TT_Barcode.vue'))
  },
  {
    id: 'second_page',
    helpText: 'Second page',
    type: 'Select',
    isRequired: () => true,
    options: () => {
      return [
        { label: 'Raisin', value: 'raisin' },
        { label: 'Zimbabwe', value: 'Zimbabwe'},
        { label: 'Android', value: "Android" }
      ]
    }
  },
  {
    id: 'hello_world',
    helpText: 'Hello World 1',
    type: 'Text',
    isRequired: () => true,
    buttons: {
      custom: {
        index: 1,
        visible: true,
        slot: 'end',
        name: 'Custom button',
        action: (fs, allfields) => {
          fs?.buttons?.mount.action(fs, allfields, { fs: allfields?.second_page })
        }
      }
    }
  },
  {
    id: 'hello_world2',
    helpText: 'Hello World 2',
    type: 'Text',
    isRequired: () => true,
    buttons: {
      custom: {
        index: 1,
        visible: true,
        slot: 'end',
        name: 'Custom button',
        action: (fs, allfields) => {
          fs?.buttons?.mount.action(fs, allfields, { fs: allfields?.second_page })
        }
      }
    }
  },
  {
    id: 'hello_world3',
    helpText: 'Hello World 3',
    type: 'Text',
    isRequired: () => true,
    buttons: {
      custom: {
        index: 1,
        visible: true,
        slot: 'end',
        name: 'Custom button',
        action: (fs, allfields) => {
          fs?.buttons?.mount.action(fs, allfields, { fs: allfields?.second_page })
        }
      }
    }
  },
  {
    id: 'last_one',
    helpText: 'Hello World 4',
    type: 'Text',
    isRequired: () => true,
    buttons: {
      custom: {
        index: 1,
        visible: true,
        slot: 'end',
        name: 'Custom button',
        action: (fs, allfields) => {
          fs?.buttons?.mount.action(fs, allfields, { fs: allfields?.second_page })
        }
      }
    }
  }
]
</script>

