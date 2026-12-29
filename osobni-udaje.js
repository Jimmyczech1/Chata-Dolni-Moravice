import { nactiData, vypisUdaje } from './data.js'
nactiData().then(vypisUdaje).catch(console.error)
