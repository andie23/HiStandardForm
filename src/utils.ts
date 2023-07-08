/**
 * Pauses execusion of code until timer is complete.. 
 * This is applicable if used as a promise like  await sleep(timer)
 */
export function sleep(timer: number) {
    return new Promise(resolve => setTimeout(resolve, timer));
}