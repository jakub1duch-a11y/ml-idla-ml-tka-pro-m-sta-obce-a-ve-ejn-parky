import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Ruler, Droplets } from 'lucide-react';
import ProductOperatingModes, { useProductConfigContactClearance } from '@/components/produkt/ProductOperatingModes';
import { getProductSpatialConfigurations } from '@/lib/productDetailConfig';

function specificOptions(product) {
  const name = `${product.slug} ${product.name}`.toLowerCase();
  const base = getProductSpatialConfigurations(product);
  if (base[0]?.[0] !== 'Solitér') return base;
  if (/aura/.test(name)) return [['Terasa','pobytová zóna','Umístění k posezení s ohledem na nábytek a okolní povrch.'],['Zahrada','samostatný prvek','Citlivé umístění do zahradní kompozice.'],['Gastro','venkovní posezení','Sestava podle členění terasy.']];
  if (/linea|alej/.test(name)) return [['Jedna řada','promenáda','Liniové rozmístění podél pěší trasy.'],['Dvě řady','pěší zóna','Protilehlé rozmístění dle šířky cesty.'],['Solitér','samostatný prvek','Umístění u pobytové plochy.']];
  if (/spir[aá]l|kruh|ring|gate|br[aá]n/.test(name)) return [['Průchozí zóna','orientace průchodu','Umístění s ohledem na pohyb návštěvníků.'],['Samostatný prvek','pobytová plocha','Volné okolí a přístup pro údržbu.'],['Sestava','opakování prvků','Rozmístění podle trasy a prostoru.']];
  if (/mrak|l[ií]z[aá]t|lolli|mlhofuk|mrkev|kv[eě]t/.test(name)) return [['Hřiště','zážitkové mlžení','Umístění s ohledem na pohyb dětí a povrch.'],['Park','pobytová zóna','Prvek v kompozici zeleně a mobiliáře.'],['Školní zahrada','sezónní provoz','Návrh s ohledem na dohled a provoz místa.']];
  if (/armist|ypsilon|ostrev|ostev/.test(name)) return [['Náměstí','architektonický solitér','Výrazný prvek v otevřeném prostoru.'],['Pobytová plocha','více prvků','Rozmístění podle pohybu návštěvníků a mobiliáře.'],['Park','sestava v zeleni','Umístění podle konkrétních podmínek.']];
  return base;
}
const field = 'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0D2F4F] focus:border-cyan-600 focus:outline-none focus:ring-4 focus:ring-cyan-100';
export default function ProductSpaceConfigurator({ product }) {
  const [configRef, inView] = useProductConfigContactClearance();
  const options = specificOptions(product);
  const [selection, setSelection] = useState(0);
  const [count, setCount] = useState(1);
  const [operatingProfile, setOperatingProfile] = useState(null);
  useEffect(() => setOperatingProfile(null), [product.slug]);
  const [place, setPlace] = useState('');
  const [space, setSpace] = useState('');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [water, setWater] = useState('Nevím');
  const [anchor, setAnchor] = useState('Dle návrhu');
  const [smart, setSmart] = useState(false);
  const [option, subtitle, description] = options[selection] || options[0];
  const teepee = product.slug === 'teepee';
  const query = new URLSearchParams({ produkt: product.slug, sestava: '1', pocet: String(count), rozmisteni: option, prostor: space, delka: length, sirka: width, lokalita: place, supla: smart ? 'ano' : 'ne', voda: water, kotveni: anchor });
  if (operatingProfile) {
    query.set('rezim', operatingProfile.mode);
    query.set('doba_h', String(operatingProfile.hours));
    if (operatingProfile.variant) query.set('varianta', operatingProfile.variant);
    if (operatingProfile.onMinutes !== null) query.set('mlzeni_min', String(operatingProfile.onMinutes));
    if (operatingProfile.offMinutes !== null) query.set('pauza_min', String(operatingProfile.offMinutes));
    if (operatingProfile.sessions !== null) query.set('pocet_spusteni', String(operatingProfile.sessions));
    if (operatingProfile.nozzleVerified && operatingProfile.totalNozzles) query.set('trysky_celkem', String(operatingProfile.totalNozzles));
    if (operatingProfile.litres) query.set('spotreba_model_l', operatingProfile.litres.map(x=>Math.round(x)).join('-'));
  }
  return <section ref={configRef} id="konfigurator-aleje" data-product-config-contact-clearance={inView || undefined} className="scroll-mt-36 bg-[#EDF8FA] py-10 sm:py-16" aria-labelledby="space-config-title">
    <div className="mx-auto max-w-7xl px-4 sm:px-8">
      <p className="text-xs font-bold uppercase tracking-[.18em] text-[#087A9B]">Navrhněte sestavu pro svůj prostor</p>
      <h2 id="space-config-title" className="mt-3 text-3xl font-bold text-[#0D2F4F] sm:text-5xl">{product.name} · návrh umístění</h2>
      <p className="mt-3 max-w-2xl text-[#35546B]">Vyberte způsob použití a doplňte podmínky místa. Návrh připravíme individuálně, bez odhadování technických parametrů.</p>
      <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]">
        <div className="rounded-3xl border border-white bg-white p-5 shadow-sm sm:p-8">
          <div className="grid gap-3 sm:grid-cols-2">{options.map(([label, sub, desc], i) => <button key={label} type="button" aria-pressed={i===selection} onClick={() => {setSelection(i); setCount(/dvojice|duo|back-to-back|gate/i.test(label) && !teepee ? 2 : 1);}} className={'rounded-2xl border p-4 text-left transition '+(i===selection?'border-cyan-600 bg-cyan-50 ring-1 ring-cyan-600':'border-slate-200 hover:bg-slate-50')}><strong className="block text-[#0D2F4F]">{label}</strong><span className="text-xs text-slate-600">{sub}</span><p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p></button>)}</div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">Počet kusů<input type="number" min="1" max="100" value={count} onChange={e=>{setCount(Math.min(100,Math.max(1,Number(e.target.value)||1)));}} className={field}/></label>
            <label className="text-sm font-semibold">Typ prostoru<select value={space} onChange={e=>setSpace(e.target.value)} className={field}><option value="">Vyberte</option>{(teepee?['Festival / event','Letní gastro','Náměstí','Sportoviště','Jiné']:['Zahrada / terasa','Park / promenáda','Náměstí','Škola / hřiště','Sportoviště','Gastro / hotel','Jiné']).map(x=><option key={x}>{x}</option>)}</select></label>
            <label className="text-sm font-semibold">Délka místa (m)<input type="number" min="0" step=".1" value={length} onChange={e=>setLength(e.target.value)} className={field}/></label>
            <label className="text-sm font-semibold">Šířka místa (m)<input type="number" min="0" step=".1" value={width} onChange={e=>setWidth(e.target.value)} className={field}/></label>
            <label className="text-sm font-semibold">Přívod vody<select value={water} onChange={e=>setWater(e.target.value)} className={field}>{['Nevím','V dosahu','Nutno řešit'].map(x=><option key={x}>{x}</option>)}</select></label>
            <label className="text-sm font-semibold">{teepee?'Zajištění stability':'Kotvení / povrch'}<select value={anchor} onChange={e=>setAnchor(e.target.value)} className={field}>{(teepee?['Dle návrhu','Zatížení','Přikotvení']:['Dle návrhu','Pevný povrch','Zeleň / zemina']).map(x=><option key={x}>{x}</option>)}</select></label>
            <label className="text-sm font-semibold sm:col-span-2">Lokalita<input value={place} onChange={e=>setPlace(e.target.value)} placeholder="Město, ulice nebo místo akce" className={field}/></label>
          </div>
          <label className="mt-5 flex items-center gap-3 text-sm"><input type="checkbox" checked={smart} onChange={e=>setSmart(e.target.checked)} className="h-5 w-5 accent-cyan-700"/> Zajímá mě chytré řízení SUPLA</label>
        </div>
        <aside className="min-w-0 overflow-hidden rounded-3xl bg-[#0A2535] p-5 text-white sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-200">Váš koncept · {product.name}</p>
          <h3 className="mt-3 text-3xl font-semibold">{option}</h3><p className="mt-2 text-white/80">{description}</p>
          {product.image_url && <img src={product.image_url} alt={product.name} loading="lazy" className="mt-5 h-48 w-full rounded-2xl bg-white/95 object-contain p-3"/>}
          <div className="mt-5 space-y-3 text-sm"><p className="flex items-center gap-3"><Ruler size={18}/>{count} ks · {length && width ? length+' × '+width+' m' : 'rozměry dle místa'}</p><p className="flex items-center gap-3"><MapPin size={18}/>{place || 'Lokalita k doplnění'}</p><p className="flex items-center gap-3"><Droplets size={18}/>Voda: {water}</p></div>
          <div className="product-space-actions">
            <a href="#provozni-rezimy" className="product-space-rezim">Nastavit režim mlžení a spočítat spotřebu <span aria-hidden="true">↓</span></a>
            <Link to={'/poptavka?'+query.toString()} className="product-space-quote">Poptat tuto sestavu <ArrowRight size={18} aria-hidden="true"/></Link>
            <p className="text-xs leading-5 text-white/70">Fotografie a podklady přiložíte v následujícím kroku. Konečné rozměry, stabilitu, kotvení a hydrauliku ověříme před nabídkou.</p>
          </div>
        </aside>
      </div>
      <div className="mt-4 sm:mt-8"><ProductOperatingModes product={product} units={count} onProfileChange={setOperatingProfile}/></div>
    </div>
  </section>;
}
