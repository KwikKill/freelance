import { reactive, ref } from 'vue'

export const currentStop = ref('accueil') // id of the section in the middle of the screen
export const projectType = ref('vitrine') // choice in the contact form, set by the offer buttons
export const insideShop = ref(false) // hidden extra: the visitor went through the door of a shop
export const draft = reactive({ name: '', email: '', message: '', sentType: '' }) // contact form, kept while reading the privacy page
export const messageSent = ref(false) // the letter of the street then goes into the mailbox
