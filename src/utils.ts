import { toastController } from "@ionic/vue";
import Fuse from "fuse.js";

/**
 * Pauses execusion of code until timer is complete.. 
 * This is applicable if used as a promise like  await sleep(timer)
 */
export function sleep(timer: number) {
    return new Promise(resolve => setTimeout(resolve, timer));
}

export function search(term: string, data: any[], keys: string[]=[]) {
    const fuse = new Fuse(data, {
        threshold: 0.3,
        keys,
        useExtendedSearch: true
    })
    return fuse.search(term, { limit: 20 }).map((i: any) => i.item)
}

export async function toast(message: string, color:'warning'|'danger'|'success', duration=3000) {
    (await toastController.create({
       message,
       duration,
       color,
       position: 'top'
    })).present()
}

export function chunk(arr: Array<any>, size: number) {
    const chunkedArray = [];
    for (let i = 0; i < arr.length; i += size) {
      chunkedArray.push(arr.slice(i, i + size));
    }
    return chunkedArray;
}