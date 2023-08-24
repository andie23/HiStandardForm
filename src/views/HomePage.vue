<template>
  <ion-page>
    <TouchForm
      formLabel="Test Form"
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

const fields: TouchFieldV2[] = [
  {
    id: "test",
    helpText: "Calendar",
    type: "Calendar"
  },
  {
    id: 'mask',
    helpText: 'IP Address',
    type: 'InputMask',
    meta: {
      delimiter: '.'
    },
    options: () => {
      return [
        {
          id: 1,
          label: "0",
          value: '',
          meta: {
            type: 'numeric',
            maxlength: 3
          }
        },
        {
          id: 2,
          label: "0",
          value: '',
          meta: {
            type: 'numeric',
            maxlength: 3
          }
        },
        {
          id: 3,
          label: "0",
          value: "",
          meta: {
            type: 'numeric',
            maxlength: 3
          }
        },
        {
          id: 4,
          label: "0",
          value: "",
          meta: {
            type: 'numeric',
            maxlength: 3
          }
        }
      ]
    }
  },
  {
    id: "barcode_input",
    helpText: "Barcode",
    type: "Barcode"
  },
  {
    id: 'calendar',
    helpText: "Calendar",
    type: "Calendar",
    onEvent: (e) => {
      switch (e.state) {
        case 'onButtonAction' :
          console.log('A button has been clicked ', e.detail.id);
          break;
        case 'beforeNext':
          console.log("Before next hook has been triggered!");
          break;
        case 'init':
          console.log('Initial hook has been triggered');
          break;
        case 'onBack':
          console.log("Going back");
          break;
      }
    }
  },
  {
    id: 'time',
    helpText: "Time",
    type: "Time",
    onEvent: (e) => {
      console.log(e.state, e.detail)
    }
  },
  {
    id: 'date',
    helpText: "Date",
    type: "Date"
  },
  {
    id: "multi_yes_no",
    helpText: "Random question",
    type: "MultiYesNo",
    options: () => {
      return [
        { label: "Peripheral neuropathy", value: '' },
        { label: "Lipodystrophy", value: '' },
        { label: "Psychosis", value: '' },
        { label: "Anemia", value: '' },
        { label: "Insomnia", value: '' }
      ]
    }
  },
  {
    id: "yes_no",
    helpText: "Random question",
    type: "YesNo",
    meta: {
      label: "Is this really a random question?"
    }
  },
  {
    id: "multiple_things",
    helpText: "Select multiple things",
    type: "MultipleSelect",
    onEvent: (e) => {
      if (e.state === 'onUpdate') {
        const helpText = `${e.fs.helpText}`.split(" ")
        const totalSelected = (e.fs.valueOptions||[])?.filter((o: any) => o.isChecked).length
        helpText[helpText.length-1] = `(${totalSelected})`
        if (totalSelected === 3) {
          return {
            allFields: {
              first_name: {
                ...e.allFields.first_name,
                helpText: "Daniel justin"
              }
            }
          }
        }
      }
    },
    options: () => {
      return [
        { label: "First thing", value: 1},
        { label: "Second thing", value: 2},
        { label: "Third thing", value: 3},
        { label: "Fourth thing", value: 4},
        { label: "Fith thing", value: 5},
        { label: "Sixieth thing", value: 6},
        { label: "Seventh thing", value: 7},
        { label: "Eighth thing", value: 8},
        { label: "Nineth thing", value: 9},
        { label: "Tenth thing", value: 10},
        { label: "Eleventh thing", value: 11},
        { label: "Twelveth thing", value: 12},
        { label: "Thirteenth thing", value: 13},
        { label: "Sixteenth thing", value: 14}
      ]
    }
  },
  {
    id: "first_name",
    helpText: "First name",
    type: 'Text',
    preset: () => ({ showVirtualKeyboard: false }) as any
  },
  {
    id: "last_name",
    helpText: "Last name",
    type: 'Text'
  },
  {
    id: "gender",
    helpText: "Gender",
    type: "Select",
    options: () => {
      return [
        { label: "Female", value: "F" },
        { label: "Male", value: "M" }
      ]
    }
  },
  {
    id: "birth_year",
    helpText: "Birth year",
    type: "Number"
  },
  { 
    id: "birth_month",
    helpText: "Birth month",
    type: "Select",
    options: () => {
      const months = [
        { label: "JAN", value: 1 },
        { label: "FEB", value: 2 },
        { label: "MAR", value: 3 },
        { label: "APR", value: 4 },
        { label: "MAY", value: 5 },
        { label: "JUN", value: 6 },
        { label: "JUL", value: 7 },
        { label: "AUG", value: 8 },
        { label: "SEP", value: 9 },
        { label: "OCT", value: 10 },
        { label: "NOV", value: 11 },
        { label: "DEC", value: 12 },
      ];
      return months
    }
  },
  {
    id: "birth_day",
    helpText: "Birth day",
    type: "Number"
  }
]
</script>
