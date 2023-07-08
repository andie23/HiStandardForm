import { defineAsyncComponent } from 'vue';

export default {
    'Text' : defineAsyncComponent(() => import('./TT_TextInput.vue')),
    'Number': defineAsyncComponent(() => import('./TT_NumberInput.vue')),
    'MultipleSelect': defineAsyncComponent(() => import('./TT_MultipleSelect.vue')),
    'IP': defineAsyncComponent(() => import('./TT_IP.vue')),
    'Calendar': defineAsyncComponent(() => import('./TT_Calender.vue')),
    'Barcode': defineAsyncComponent(() => import('./TT_Barcode.vue')),
    'Select' : defineAsyncComponent(() => import('./TT_Select.vue'))
} as any