export const SYMBOLS = [
    ['1', '2', '3', '+', '-', '/', '*'],
    ['4', '5', '6', '%', '=', '<', '>'],
    ['7', '8', '9', '.', ','],
    ['',  '0', '']
]

export const NUMBER_PAD_LO = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['',  '0', '']
]

export const ALPHABETICAL_LO = [
    ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', '.'],
    ['i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q'],
    ['r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']
]

export const QWERTY_LO = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', "'"],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm',',', '.']
]

export const CHARACTERS_AND_NUMBERS_LO = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["z", "x", "c", "v", "b", "n", "m"], 
]

export const NOTE_PAD_KEYBOARD = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'Del'],
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p", 'Clear'],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", ".", "Caps"],
    ["z", "x", "c", "v", "b", "n", "m", "<", ">", "/", "Enter"], 
]

export const FUNCTION_BUTTONS = [
    ['?123', 'Delete'],
    ['A-Z','CAPS'],
    ['Qwerty','Space']
]

export default {
    '?123': SYMBOLS,
    'A-Z': ALPHABETICAL_LO,
    'Qwerty': QWERTY_LO,
    NOTE_PAD_KEYBOARD,
    CHARACTERS_AND_NUMBERS_LO,
    NUMBER_PAD_LO,
} as Record<string, Array<string[]>>