<template>
  <ion-page>
    <TouchForm
      :onFinish="() => {
        console.log('ariba')
      }"
      :fields="[
        {
          id: 'hello_world',
          helpText: 'Hello World',
          type: 'Text',
          isRequired: () => false,
          buttons: {
          'custom': {
            index: 1,
            visible: true,
            slot: 'end',
            name: 'Custom button',
            action: () => undefined
          }
        }
        },
        {
            id: 'second_page',
            helpText: 'Second page',
            type: 'Text',
            isRequired: () => false
          }
      ]"
    ></TouchForm>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from '@ionic/vue';
import TouchForm from "../FormComponent.vue"
</script>

