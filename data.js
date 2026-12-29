import { API, KLIC } from './konfigurace.js'

/** Jediné, co web z databáze dostane: nastavení, ceník a obsazené termíny. */
export async function nactiData() {
  const o = await fetch(`${API}/rest/v1/rpc/web_data`, { headers: { apikey: KLIC }, signal: AbortSignal.timeout(15000) })
  if (!o.ok) throw new Error(`Databáze: ${o.status}`)
  return o.json()
}
/** Název a kontakty na stránce. Text z databáze se vkládá vždy jako text, nikdy jako HTML. */
export function vypisUdaje(d) {
  const puvodni = document.querySelector('[data-nazev]').textContent
  document.title = document.title.replace(puvodni, d.nazev)
  for (const e of document.querySelectorAll('[data-nazev]')) e.textContent = d.nazev.replace(/ (\S) /g, ' $1\u00a0').replace(/ (?=\S+$)/, '\u00a0') // předložka ani místo se nezalomí
  for (const e of document.querySelectorAll('[data-pole]')) {
    const h = d[e.dataset.pole]
    if (!h) continue
    const cil = e.querySelector('a') ?? e.querySelector('dd') ?? e
    cil.textContent = h
    if (cil.tagName === 'A') cil.href = e.dataset.pole === 'email' ? `mailto:${h}` : `tel:${h.replace(/[^\d+]/g, '')}`
    e.hidden = false
  }
}
