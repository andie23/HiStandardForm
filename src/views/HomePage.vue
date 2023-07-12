<template>
  <ion-page>
    <TouchForm
      :onFinish="() => {
        console.log('ariba')
      }"
      :fields="[
        {
          id: 'second_page',
          helpText: 'Second page',
          type: 'Select',
          isRequired: () => true,
          options: () => {
            return [
              { label: 'Raisin', value: 'raisin' },
              { label: 'Zimbabwe', value: 'Zimbabwe'}, 
              { label: '1 Ntchana', value: 'Ntchana' }, 
              { label: '2 Ntchana', value: 'Ntchana' }, 
              { label: '3 Ntchana', value: 'Ntchana' }, 
              { label: '4 Ntchana', value: 'Ntchana' }, 
              { label: '5 Ntchana', value: 'Ntchana' }, 
              { label: '6 Ntchana', value: 'Ntchana' }, 
              { label: '7 Ntchana', value: 'Ntchana' }, 
              { label: '8 Ntchana', value: 'Ntchana' },
              { label: '9 Ntchana', value: 'Ntchana' }, 
              { label: '10 Ntchana', value: 'Ntchana' }, 
              { label: '11 Ntchana', value: 'Ntchana' }, 
              { label: '12 Ntchana', value: 'Ntchana' }, 
              { label: '13 Ntchana', value: 'Ntchana' }, 
              { label: '14 Ntchana', value: 'Ntchana' }, 
              { label: '15 Ntchana', value: 'Ntchana' }, 
              { label: '16 Ntchana', value: 'Ntchana' }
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
      ]"
    ></TouchForm>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from '@ionic/vue';
import TouchForm from "../FormComponent.vue"
</script>

