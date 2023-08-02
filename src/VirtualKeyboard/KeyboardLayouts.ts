export const DEFAULT_KEYPAD = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['.', '0', 'Del'],
    ['',  'Done', '']
]

export const PRESCRIPTION_KEYPAD = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['Del', '0', '.'],
    ['Unknown', '', ''],
]
export const FLOAT_KEYPAD = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['.', '0', '']
]
export const VITALS_KEYPAD = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['.', '0', 'Del'],
    ['Clear',  '%', '/']
]
export const DRUG_DISPENSER_KEYPAD = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['Del.', '0', 'Clear'],
]
export const CD4_COUNT_PAD_LO = [
    ['1', '2', '3', '<'],
    ['4', '5', '6', '>'],
    ['7', '8', '9', '='],
    ['',  '0', '']
]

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

export const MONTHLY_DAYS_LO = [
    ['1', '2', '3', '4', '5', '6', '7'],
    ['8', '9', '10', '11', '12', '13', '14'],
    ['15', '16', '17', '18', '19', '20', '21'],
    ['22', '23', '24', '25', '26', '27', '28'],
    ['29', '30', '31']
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
    ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', '-', '.'],
    ['i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q'],
    ['r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']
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
    MONTHLY_DAYS_LO,
    NUMBER_PAD_LO,
    CD4_COUNT_PAD_LO,
    DRUG_DISPENSER_KEYPAD,
    VITALS_KEYPAD,
    FLOAT_KEYPAD,
    PRESCRIPTION_KEYPAD,
    DEFAULT_KEYPAD
} as Record<string, Array<string[]>>