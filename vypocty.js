// Dny jsou texty „2026-12-29“ a počítá se v UTC, takže výsledek nezávisí na zařízení ani na letním čase.
export const posun = (d, o) => new Date(Date.parse(d) + o * 864e5).toISOString().slice(0, 10)
export const noci = (od, po) => (Date.parse(po) - Date.parse(od)) / 864e5
/** 0 = neděle, 5 = pátek, 6 = sobota */
export const denTydne = (d) => new Date(d).getUTCDay()
export const kc = (h) => (h / 100).toLocaleString('cs-CZ', { maximumFractionDigits: 2 }) + '\u00a0Kč'
export const datum = (d, rok = true) => { const [r, m, x] = d.split('-').map(Number); return `${x}.\u00a0${m}.${rok ? '\u00a0' + r : ''}` }
export const mnozne = (n, a, b, c) => `${n}\u00a0${n === 1 ? a : n > 1 && n < 5 ? b : c}`

export const obsazeno = (data, d) => data.obsazeno.some(([a, b]) => a <= d && d < b)
export const volno = (data, od, po) => !data.obsazeno.some(([a, b]) => a < po && od < b)

/** Rozpis ceny v haléřích. Server ho počítá znovu a při rozdílu poptávku odmítne. */
export function cena(data, { od, po, dospeli, deti, pes }) {
  const n = noci(od, po)
  let ubytovani = 0
  for (let i = 0; i < n; i++) {
    const d = posun(od, i)
    const s = data.sezony.find((x) => x.mesice.includes(Number(d.slice(5, 7))))
    if (!s) return null
    ubytovani += [5, 6].includes(denTydne(d)) ? s.vikend : s.vsedni
  }
  const r = {
    ubytovani, uklid: data.uklid_za_osobu * (dospeli + deti), pes: pes ? data.pes_za_noc * n : 0,
    poplatek: data.poplatek_z_pobytu * dospeli * n,
  }
  return { ...r, celkem: r.ubytovani + r.uklid + r.pes + r.poplatek }
}
