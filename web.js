import { API, KLIC, TURNSTILE } from './konfigurace.js'
import { nactiData, vypisUdaje } from './data.js'
import { cena, datum, denTydne, kc, mnozne, noci, obsazeno, posun, volno } from './vypocty.js'

const $ = (i) => document.getElementById(i)
const el = (znacka, vlastnosti = {}, ...deti) => { const e = Object.assign(document.createElement(znacka), vlastnosti); e.append(...deti); return e }

/* menu na mobilu */
const menu = (otevrit) => { $('top').classList.toggle('otevreno', otevrit); $('menu').setAttribute('aria-expanded', otevrit) }
$('menu').onclick = () => menu($('menu').getAttribute('aria-expanded') !== 'true')
$('nav').onclick = () => menu(false)
$('top').onkeydown = (e) => { if (e.key === 'Escape') { menu(false); $('menu').focus() } }

/* program víkendu */
const PROGRAM = {
  Zima: [['Zabydlete se a uvařte něco velkého do jednoho hrnce.', 'Lyže připravte ke dveřím už večer.'], ['Dopoledne na sjezdovku v Karlově pod Pradědem nebo na běžky.', 'Odpoledne s dětmi na sáňky, večer deskovky.'], ['Procházka zasněženou Karlovou Studánkou a cestou domů oběd v Rýmařově.']],
  Jaro: [['První večerní procházka vsí, zatím v bundě.'], ['Rešovské vodopády mají po tání nejvíc vody.', 'Odpoledne káva v Karlově Studánce.'], ['Ráno na rozhlednu nad Novou Vsí, pak pomalé balení.']],
  Léto: [['Příjezd za světla a dlouhá večeře.'], ['Brzy ráno na Praděd, než přijdou davy a horko.', 'Odpoledne koupání ve Slezské Hartě.'], ['Pozdní snídaně a krátká zastávka v Malé Morávce.']],
  Podzim: [['Deka, čaj a první večer mezi barevnými stromy.'], ['Velká kotlina v podzimních barvách.', 'Cestou zpátky se dívejte po houbách.'], ['Rozhledna nad Novou Vsí, ideálně když v údolí leží mlha.']],
}
const m = new Date().getMonth() + 1
const obdobi = (k) => {
  $('vikend').dataset.obdobi = k
  for (const b of $('tabs').children) b.setAttribute('aria-pressed', b.textContent === k)
  $('days').replaceChildren(...PROGRAM[k].map((t, i) => el('div', {}, el('h3', { textContent: ['Pátek', 'Sobota', 'Neděle'][i] }), ...t.map((x) => el('p', { textContent: x })))))
}
$('tabs').append(...Object.keys(PROGRAM).map((k) => el('button', { type: 'button', textContent: k, onclick: () => obdobi(k) })))
obdobi(m === 12 || m < 4 ? 'Zima' : m < 6 ? 'Jaro' : m < 9 ? 'Léto' : 'Podzim')
/* smrky: x, spodek, výška */
$('les').innerHTML = [[40, 545, 150], [105, 550, 110], [160, 548, 170], [225, 550, 120], [285, 546, 90], [600, 536, 70], [645, 536, 95], [690, 534, 60], [940, 524, 105], [975, 524, 75], [1215, 524, 120], [1262, 526, 90], [1310, 526, 150], [1372, 528, 110], [1420, 528, 165]]
  .map(([x, y, v]) => { const s = v * 0.2; return `<path d="M${x} ${y - v}l${s * 0.55} ${v * 0.36}h${-s * 0.2}l${s * 0.55} ${v * 0.32}h${-s * 0.2}l${s * 0.6} ${v * 0.32}h${-s * 2.6}l${s * 0.6} ${-v * 0.32}h${-s * 0.2}l${s * 0.55} ${-v * 0.32}h${-s * 0.2}Z"/>` }).join('')

/* galerie */
const FOTKY = [['zima', 'Chata pod sněhem'], ['linka', 'Kuchyňka'], ['okno', 'Vřes a krmítko na okně'], ['chata-1600', 'Chata číslo 38', 'chata-800'], ['drez', 'Pracovní deska s osvětlením'],
  ['vres', 'Vřes v ranním slunci'], ['kuchynka', 'Varná deska, dřez a myčka'], ['rano', 'Ráno mezi stromy'], ['kvetiny', 'Podzimní vřesy u stěny']]
$('gal').append(...FOTKY.map(([s, popis, maly], i) => el('button', { type: 'button', ariaLabel: `Zvětšit: ${popis}`, onclick: () => { ukaz(i); $('dlg').showModal() } }, el('img', { src: `fotky/${maly ?? s}.jpg`, alt: '', loading: 'lazy' }))))
let foto = 0
const ukaz = (i) => { foto = (i + FOTKY.length) % FOTKY.length; $('big').src = `fotky/${FOTKY[foto][0]}.jpg`; $('big').alt = $('cap').textContent = FOTKY[foto][1] }
$('dp').onclick = () => ukaz(foto - 1); $('dn').onclick = () => ukaz(foto + 1); $('dx').onclick = () => $('dlg').close()
$('dlg').onclick = (e) => { if (e.target === $('dlg')) $('dlg').close() }
$('dlg').onkeydown = (e) => { if (e.key === 'ArrowLeft') ukaz(foto - 1); if (e.key === 'ArrowRight') ukaz(foto + 1) }

/* výlety */
$('tl').append(...[
  ['rozhledna', 'Rozhledna Nová Ves', 'Krátký výlet', 'Dřevěná rozhledna nad místní částí Dolní Moravice, vysoká 31,5 metru.'],
  ['karlov', 'Karlov pod Pradědem', 'Lyže i turistika', 'V zimě sjezdovky, v létě výchozí místo tras do hor.'],
  ['praded', 'Praděd', 'Celý den', 'Nejvyšší hora Moravy s vysílačem. Od Ovčárny vede nahoru asfaltka, zvládne ji i kočárek.'],
  ['kotlina', 'Velká kotlina', 'Celý den', 'Ledovcový kar pod Vysokou holí, jedno z botanicky nejbohatších míst v Česku.'],
  ['studanka', 'Karlova Studánka', 'Půl dne', 'Horské lázně s dřevěnými domy a pitným pramenem.'],
  ['resov', 'Rešovské vodopády', 'Půl dne', 'Lávky a schody skalní soutěskou na potoce Huntava, kus za Rýmařovem.'],
].map(([f, n, t, p]) => el('div', {}, el('img', { src: `fotky/vylety/${f}.jpg`, alt: n, width: 900, height: 600, loading: 'lazy' }), el('h3', { textContent: n }), el('small', { textContent: t }), el('p', { textContent: p }),
  el('a', { href: `https://mapy.com/cs/turisticka?q=${encodeURIComponent(n)}`, target: '_blank', rel: 'noopener', textContent: 'Ukázat na mapě', ariaLabel: `Ukázat na mapě: ${n}` }))))

/* Licence CC BY-SA vyžaduje autora, odkaz na originál a zmínku o úpravě. S vlastními fotkami řádek zmizí. */
const AUTORI = [['Rozhledna', 'Danuše Kotrlová', 'Nová_Ves,_rozhledna.jpg'], ['Karlov', 'Palickap', 'Karlov_pod_Pradědem,_vleky.jpg'], ['Praděd', 'MrPetr', 'TV_tower_Praděd,_Jeseníky.jpg'],
  ['Velká kotlina', 'Petr Štefek', 'Velký_kotel_od_jihu.jpg'], ['Karlova Studánka', 'Vlach Pavel', 'Karlova_Studánka,_Libuše.jpg'], ['Rešovské vodopády', 'Danuše Kotrlová', 'Rešovské_vodopády_na_podzim_02.jpg']]
const odkaz = (href, textContent) => el('a', { href, textContent, target: '_blank', rel: 'noopener' })
$('autori').append('Fotky výletů z Wikimedia Commons, oříznuté, licence ', odkaz('https://creativecommons.org/licenses/by-sa/4.0/deed.cs', 'CC BY-SA 4.0'), ': ',
  ...AUTORI.flatMap(([misto, autor, soubor], i) => [i ? ', ' : '', odkaz(`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(soubor)}`, misto), ` (${autor})`]), '.')

/* ---------- vše, co závisí na databázi ---------- */
const MESICE = ['Leden', 'Únor', 'Březen', 'Duben', 'Květen', 'Červen', 'Červenec', 'Srpen', 'Září', 'Říjen', 'Listopad', 'Prosinec']
const prvni = (d) => d.slice(0, 7) + '-01'
const dalsiMesic = (d, o) => { const [r, x] = d.split('-').map(Number); return new Date(Date.UTC(r, x - 1 + o, 1)).toISOString().slice(0, 10) }
let D, od = null, po = null, pohled, nejdriv, posledni, robot = null

const cislo = (id) => Math.max(0, Math.trunc(Number($(id).value)) || 0)
const pobyt = () => ({ od, po, dospeli: cislo('dospeli'), deti: cislo('deti'), pes: $('pes').checked })
const problem = () => {
  if (!od || !po) return 'Vyberte v kalendáři den příjezdu a odjezdu.'
  if (noci(od, po) < D.min_noci) return `Pronajímáme nejméně na ${mnozne(D.min_noci, 'noc', 'noci', 'nocí')}.`
  const p = pobyt()
  if (p.dospeli < 1) return 'Pojede aspoň jeden dospělý?'
  if (p.dospeli + p.deti > D.kapacita) return `Do chaty se vejde nejvýš ${mnozne(D.kapacita, 'osoba', 'osoby', 'osob')}.`
  if (!cena(D, p)) return 'Pro tento termín zatím nemáme cenu. Napište nám.'
  return ''
}
const mesic = (zac) => {
  const mrizka = el('div', { className: 'grid' })
  mrizka.append(...['po', 'út', 'st', 'čt', 'pá', 'so', 'ne'].map((x) => el('span', { textContent: x })))
  for (let d = zac; d.slice(0, 7) === zac.slice(0, 7); d = posun(d, 1)) {
    const plno = obsazeno(D, d), kraj = d === od || d === po, uvnitr = od && po && od < d && d < po
    const odjezd = od && !po && d > od && volno(D, od, d) /* odjezd smí být v den cizího příjezdu */
    const b = el('button', { type: 'button', textContent: Number(d.slice(8)), className: kraj ? 'end' : uvnitr ? 'in' : plno ? 'busy' : '',
      disabled: d < nejdriv || d > posledni || (plno && !odjezd && !kraj), ariaLabel: datum(d) + (plno ? ', obsazeno' : ''), ariaPressed: String(!!(kraj || uvnitr)) })
    b.dataset.d = d
    if (d === zac) b.style.gridColumnStart = ((denTydne(d) + 6) % 7) + 1
    mrizka.append(b)
  }
  return el('div', {}, el('h3', { textContent: `${MESICE[Number(zac.slice(5, 7)) - 1]} ${zac.slice(0, 4)}` }), mrizka)
}
const kresli = () => {
  $('months').replaceChildren(mesic(pohled), mesic(dalsiMesic(pohled, 1)))
  $('prev').disabled = pohled <= prvni(D.dnes); $('next').disabled = pohled >= prvni(posledni)
  $('hint').textContent = !od ? 'Kdy přijedete?' : !po ? 'Kdy odjedete?' : `${datum(od, false)} – ${datum(po, false)}`
  const p = pobyt(), chyba = problem(), c = od && po ? cena(D, p) : null
  const r = [['Příjezd', od ? datum(od) : 'vyberte'], ['Odjezd', po ? datum(po) : 'vyberte']]
  if (c) {
    r.push([mnozne(noci(od, po), 'noc', 'noci', 'nocí'), kc(c.ubytovani)], [`Úklid, ${mnozne(p.dospeli + p.deti, 'osoba', 'osoby', 'osob')}`, kc(c.uklid)])
    if (c.pes) r.push(['Pes', kc(c.pes)])
    if (c.poplatek) r.push(['Poplatek z pobytu obci', kc(c.poplatek)])
  }
  $('sum').replaceChildren(...r.map(([a, b]) => el('div', {}, el('dt', { textContent: a }), el('dd', { textContent: b }))))
  $('total').textContent = kc(c?.celkem ?? 0)
  $('msg').textContent = od && po ? chyba : ''
}
const vyber = (a, b) => { od = a; po = b; pohled = prvni(a); kresli() }

$('months').onclick = (e) => {
  const d = e.target.closest('button')?.dataset.d
  if (!d) return
  if (od && !po && d > od && volno(D, od, d)) po = d
  else if (!obsazeno(D, d)) { od = d; po = null }
  kresli(); $('months').querySelector(`[data-d="${d}"]`)?.focus()
}
$('prev').onclick = () => { pohled = dalsiMesic(pohled, -1); kresli() }
$('next').onclick = () => { pohled = dalsiMesic(pohled, 1); kresli() }
for (const i of ['dospeli', 'deti', 'pes']) $(i).oninput = kresli

/* Ochrana proti robotům se načte, až když člověk začne vyplňovat formulář. */
$('form').addEventListener('focusin', () => {
  if (robot !== null) return
  robot = ''
  window.robotHotov = () => { robot = window.turnstile.render('#robot', { sitekey: TURNSTILE, language: 'cs', theme: 'light', size: 'flexible' }) }
  document.head.append(el('script', { src: 'ukazka-robot.js', async: true }))
})
$('form').onsubmit = async (e) => {
  e.preventDefault()
  const chyba = problem()
  if (chyba) { $('msg').textContent = chyba; return }
  const token = robot && window.turnstile.getResponse(robot)
  if (!token) { $('msg').textContent = 'Ověřujeme, že nejste robot. Zkuste to za pár vteřin znovu.'; return }
  const p = pobyt()
  $('odeslat').disabled = true; $('msg').textContent = 'Odesílám…'
  try {
    const o = await fetch(`${API}/functions/v1/poptavka`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KLIC }, signal: AbortSignal.timeout(30000),
      body: JSON.stringify({ prijezd: p.od, odjezd: p.po, dospeli: p.dospeli, deti: p.deti, pes: p.pes, cena: cena(D, p).celkem, token,
        ...Object.fromEntries(['jmeno', 'telefon', 'email', 'vzkaz', 'web'].map((i) => [i, $(i).value])) }),
    })
    const v = await o.json()
    if (!o.ok) throw Object.assign(new Error(v.chyba), { znama: true })
    $('book').hidden = true; $('hotovo').hidden = false; $('hotovo').focus()
  } catch (x) {
    $('msg').textContent = x.znama && x.message ? x.message : 'Odeslání se nepovedlo. Zkontrolujte připojení a zkuste to znovu.'
    window.turnstile.reset(robot)
  } finally { $('odeslat').disabled = false }
}

function vykresli() {
  vypisUdaje(D)
  nejdriv = posun(D.dnes, D.nejdriv_za_dni); posledni = posun(D.dnes, 730); pohled = prvni(nejdriv)
  $('facts').replaceChildren(...[[`Až ${mnozne(D.kapacita, 'osoba', 'osoby', 'osob')}`, 'v celé chatě'], [`Od ${kc(Math.min(...D.sezony.flatMap((s) => [s.vsedni, s.vikend])))}`, 'za noc pro všechny'],
    [`Od ${D.min_noci === 1 ? 'jedné noci' : `${D.min_noci} nocí`}`, 'na víkend i na týden'], [`Od ${D.prijezd_od}`, 'můžete přijet']].map(([a, b]) => el('div', {}, el('b', { textContent: a }), b)))
  $('facts').hidden = false

  /* víkendy v úvodu */
  const delka = Math.max(2, D.min_noci)
  const patek = posun(nejdriv, (5 - denTydne(nejdriv) + 7) % 7)
  if (delka > 2) $('wkt').textContent = `Vyberte si pobyt od pátku, ${mnozne(delka, 'noc', 'noci', 'nocí')}`
  const dlazdice = (i) => {
    const a = posun(patek, i * 7), b = posun(a, delka), ok = volno(D, a, b)
    return b > posledni ? null : el('button', { type: 'button', disabled: !ok, onclick: () => { vyber(a, b); $('rezervace').scrollIntoView() } }, `${datum(a, false)} – ${datum(b, false)}${b.slice(0, 4) === patek.slice(0, 4) ? '' : ` ${b.slice(0, 4)}`}`, el('span', { textContent: ok ? 'volno' : 'obsazeno' }))
  }
  const pridej = (n) => {
    const od = $('wk').childElementCount, nove = Array.from({ length: n }, (_, i) => dlazdice(od + i)).filter(Boolean)
    $('wk').append(...nove)
    $('dalsi').hidden = nove.length < n
    return nove
  }
  $('wk').replaceChildren(); pridej(6)
  /* fokus na první nový volný víkend, ať jde pokračovat i z klávesnice */
  $('dalsi').onclick = () => pridej(6).find((x) => !x.disabled)?.focus({ preventScroll: true })

  /* ceník */
  const nazvy = (ms) => {
    const n = (x) => MESICE[(x - 1) % 12].toLowerCase(), ma = (x) => ms.includes(((x + 11) % 12) + 1)
    if (ms.length === 12) return 'celý rok'
    return ms.filter((x) => !ma(x - 1)).sort((a, b) => a - b).map((x) => {
      let k = x
      while (ma(k + 1)) k++
      return k === x ? n(x) : `${n(x)} ${k === x + 1 ? 'a' : 'až'} ${n(k)}`
    }).join(', ')
  }
  $('rates').replaceChildren(...D.sezony.map((s) => el('tr', {}, el('th', { scope: 'row' }, s.nazev, el('small', { textContent: nazvy(s.mesice) })), el('td', { textContent: kc(s.vsedni) }), el('td', { textContent: kc(s.vikend) }))))
  $('plus').replaceChildren(...[
    ['Závěrečný úklid', D.uklid_za_osobu, 'za osobu, jednou za pobyt, včetně energií a povlečení'], ['Pes', D.pes_za_noc, 'za noc'],
    ['Poplatek z pobytu', D.poplatek_z_pobytu, 'za dospělého a noc, odvádíme ho obci; lidé starší 70 let ho neplatí'],
  ].filter((x) => x[1]).map(([a, c, b]) => el('div', {}, el('dt', { textContent: a }), el('dd', {}, el('b', { textContent: kc(c) }), ` ${b}`))))
  $('plus').hidden = false
  if (D.poplatek_z_pobytu) $('pozn').textContent = 'Jede s vámi někdo starší 70 let? Napište to do vzkazu, poplatek obci za něj odečteme.'

  $('psi').textContent = `Přivezeme psa (${kc(D.pes_za_noc)} za noc)`
  $('casy').textContent = `Příjezd od ${D.prijezd_od}, odjezd do ${D.odjezd_do}. V pátek počítáme i s pozdním příjezdem, jen nám dejte vědět.`
  if (D.storno) $('storno').textContent = D.storno
  $('dospeli').max = $('deti').max = D.kapacita
  $('book').hidden = false; $('chyba').hidden = true
  kresli()
}
async function nacti() {
  try { D = await nactiData(); vykresli() } catch (e) {
    console.error(e)
    $('book').hidden = true; $('chyba').hidden = false
    $('dalsi').hidden = true
    $('wk').replaceChildren(el('p', { className: 'wide', textContent: 'Volné víkendy se teď nepodařilo načíst.' }))
  }
}
$('znovu').onclick = nacti
await nacti()
