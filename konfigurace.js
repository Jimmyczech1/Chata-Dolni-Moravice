// Ukázka: místo databáze odpovídá tento soubor.
export const API = 'ukazka:'
export const KLIC = ''
export const TURNSTILE = ''
const den = (n) => { const d = new Date(); return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate() + n)).toISOString().slice(0, 10) }
const patek = (5 - new Date().getDay() + 7) % 7
const DATA = {
  dnes: den(0), nazev: 'Červená Chata v Dolní Moravici', email: null, telefon: null, provozovatel: null, kapacita: 10, min_noci: 2, nejdriv_za_dni: 0,
  prijezd_od: '15:00', odjezd_do: '10:00', pes_za_noc: 15000, uklid_za_osobu: 20000, poplatek_z_pobytu: 2000,
  storno: 'Storno podmínky vám pošleme s potvrzením rezervace.',
  sezony: [{ nazev: 'Zima', mesice: [1, 2, 3, 12], vikend: 290000, vsedni: 240000 }, { nazev: 'Léto', mesice: [7, 8], vikend: 270000, vsedni: 220000 }, { nazev: 'Jaro a podzim', mesice: [4, 5, 6, 9, 10, 11], vikend: 240000, vsedni: 190000 }],
  obsazeno: [[7, 9], [21, 24], [25, 28], [42, 44], [63, 67]].map(([a, b]) => [den(patek + a), den(patek + b)]),
}
const puvodni = window.fetch.bind(window)
window.fetch = async (u, n) => String(u).startsWith(API) ? Response.json(String(u).includes('web_data') ? DATA : {}) : puvodni(u, n)
