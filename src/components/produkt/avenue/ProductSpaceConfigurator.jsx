import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Layers3 } from 'lucide-react';
import ProductOperatingModes, { useProductConfigContactClearance } from '@/components/produkt/ProductOperatingModes';
import { getProductSpatialConfigurations } from '@/lib/productDetailConfig';
<<<<<<< HEAD
import { BENDY_VARIANTS } from '@/lib/bendyVariants';
import { getStudioMedia } from '@/lib/studioMedia';
=======
import { getProductStudioPreview } from '@/lib/productPageMedia';
import { isProductMediaAllowed } from '@/lib/productMediaGuard';
import { APPROVED_INSPIRATION } from '@/lib/productInspirationCatalog.mjs';
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e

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
  const [smart, setSmart] = useState(false);
  const [option, , description] = options[selection] || options[0];
  const teepee = product.slug === 'teepee';
<<<<<<< HEAD
  const isGate = product.slug === 'mlzna-brana-gate';
  const allVariants = (Array.isArray(product.variants) ? product.variants.filter(v => v?.name) : []).map(v=>product.slug==='mlzitko-bendy' ? {...v,name:v.name==='BENDY_60'?BENDY_VARIANTS.radius60:v.name==='BENDY_76'?BENDY_VARIANTS.radius76:v.name} : v);
  const isV = v => /\bV\b|lomen/i.test(v.name);
  const isStraight = v => (/straight|rovn|\bU\b/i.test(v.name) || /^BRÁNA GATE (60_2115|60_2130|76_2130)$/.test(v.name)) && !isV(v);
  const gateVariants = isGate ? allVariants.filter(option === 'V' ? isV : isStraight) : [];
  if (isGate && option === 'V' && !gateVariants.length && product.visual_master_verified && product.visual_master_reference_url) {
    gateVariants.push({name:'GATE V – lomený střed', image_url:product.visual_master_reference_url});
  }
  // An unmatched shape must not inherit another variant's photo or nozzle count.
  const selectedProduct = isGate ? {...product, variants:gateVariants.length ? gateVariants : [{name:option === 'V' ? 'GATE V' : 'GATE Straight'}], water_consumption:gateVariants.length ? product.water_consumption : ''} : {...product,variants:allVariants};
  const exactVariant = (isGate ? gateVariants : allVariants).find(v=>v.name===operatingProfile?.variant) || (isGate ? gateVariants[0] : null);
  // The previously mapped TEEPEE studio asset actually contains identifiable event visitors. Use its confirmed catalog-only hero for this new placement.
  const familyPreview = teepee ? (product.hero_visual_verified ? product.hero_product_image_url : null) : getStudioMedia(product) || (product.visual_master_verified ? product.visual_master_reference_url : null);
  const scene = exactVariant?.image_url || (!isGate ? familyPreview : null);
  const [failedScene,setFailedScene] = useState('');

=======
  const preview=getProductStudioPreview(product);
  const auraScene=product.slug==='aura-mlzitko' && APPROVED_INSPIRATION.find(x=>x.slug===product.slug && x.kind==='image' && x.environment==='rezidencni_zahrada' && x.configuration==='single' && isProductMediaAllowed(product,x.url));
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
  const query = new URLSearchParams({ produkt: product.slug, sestava: '1', pocet: String(count), rozmisteni: option, supla: smart ? 'ano' : 'ne' });
  if (operatingProfile && (!isGate || selectedProduct.variants.some(v=>v.name===operatingProfile.variant))) {
    query.set('rezim', operatingProfile.mode);
    query.set('doba_h', String(operatingProfile.hours));
    if (operatingProfile.variant) query.set('varianta', operatingProfile.variant);
    if (operatingProfile.onMinutes !== null) query.set('mlzeni_min', String(operatingProfile.onMinutes));
    if (operatingProfile.offMinutes !== null) query.set('pauza_min', String(operatingProfile.offMinutes));
    if (operatingProfile.sessions !== null) query.set('pocet_spusteni', String(operatingProfile.sessions));
    if (operatingProfile.nozzleVerified && operatingProfile.totalNozzles) query.set('trysky_celkem', String(operatingProfile.totalNozzles));
    if (operatingProfile.litres) query.set('spotreba_model_l', operatingProfile.litres.map(x=>Math.round(x)).join('-'));
  }
  return <section ref={configRef} id="konfigurator-aleje" data-product-config-contact-clearance={inView || undefined} className="scroll-mt-36 mist-config-workbench py-10 sm:py-16" aria-labelledby="space-config-title">
    <div className="mx-auto max-w-7xl px-4 sm:px-8">
      <p className="text-xs font-bold uppercase tracking-[.18em] text-[#087A9B]">Navrhněte sestavu pro svůj prostor</p>
      <h2 id="space-config-title" className="mt-3 text-3xl font-bold text-[#0D2F4F] sm:text-5xl">{product.name} · návrh umístění</h2>
      <p className="mt-3 max-w-2xl text-[#35546B]">Pokud už máte představu o sestavě, zvolte rozmístění a počet. Jinak rovnou přejděte k poptávce.</p>
      <div className="mist-config-shell mt-8">
        <div className="mist-config-main">
          <div className="mist-config-controls">
            <p className="mist-config-step">01 / Vyberte sestavu</p>
            <div className="grid gap-3 sm:grid-cols-2">{options.map(([label, sub, desc], i) => <button key={label} type="button" aria-pressed={i===selection} onClick={() => {setSelection(i); setOperatingProfile(null); setCount(/dvojice|duo|back-to-back|gate/i.test(label) && !teepee ? 2 : 1);}} className={'mist-config-option rounded-xl border p-4 text-left transition '+(i===selection?'border-cyan-700 bg-cyan-50 ring-1 ring-cyan-700':'border-slate-200 hover:bg-slate-50')}><strong className="flex items-center justify-between gap-2 text-[#0D2F4F]">{label}{i===selection && <Check size={18} aria-hidden="true"/>}</strong><span className="text-xs text-slate-600">{sub}</span><p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p></button>)}</div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">Počet kusů<input type="number" min="1" max="100" value={count} onChange={e=>{setCount(Math.min(100,Math.max(1,Number(e.target.value)||1)));}} className={field}/></label>
              <label className="flex items-center gap-3 text-sm self-end min-h-12"><input type="checkbox" checked={smart} onChange={e=>setSmart(e.target.checked)} className="h-5 w-5 accent-cyan-700"/> Chytré řízení SUPLA</label>
            </div>
          </div>
          <div className="mist-config-preview" aria-live="polite">
            <p className="mist-config-step">Živý přehled · {product.name}</p>
            <figure className="mist-config-stage">
              {scene && failedScene!==scene ? <img key={scene} src={scene} alt={exactVariant?.name || product.name} loading="lazy" decoding="async" onError={()=>setFailedScene(scene)} /> : <div className="mist-config-missing"><Layers3 size={44} strokeWidth={1.4}/><strong>{product.name} · {option}</strong><span>Přesný obrazový náhled této varianty zatím nemáme ověřený.</span></div>}
            </figure>
            <div className="mist-config-preview-copy"><h3>{option} <span>· {count} ks</span></h3><p>{description}</p>{exactVariant?.name && <p className="text-sm font-semibold">{exactVariant.name}</p>}<p className="text-xs">{exactVariant?.image_url ? 'Náhled vybraného provedení, nikoli výkres rozmístění.' : 'Referenční náhled produktové rodiny; konkrétní variantu a polohu upřesníme.'}</p></div>
          </div>
        </div>
<<<<<<< HEAD
        <div className="mist-config-calculator">
          <p className="mist-config-step">02 / Nastavte provoz</p>
          <ProductOperatingModes key={isGate ? option : product.slug} product={selectedProduct} units={count} onProfileChange={setOperatingProfile}/>
        </div>
        <div className="mist-config-footer">
          <div><p className="mist-config-step">03 / Pošlete nám svoji sestavu</p><p className="font-semibold text-lg">{product.name} · {option} · {count} ks{smart ? ' · SUPLA' : ''}</p><p className="text-sm text-slate-600">Fotku místa nebo výkres můžete přiložit v poptávce.</p></div>
          <Link to={'/poptavka?'+query.toString()} className="mist-config-submit">Poptat tuto sestavu <ArrowRight size={20} aria-hidden="true"/></Link>
        </div>
=======
        <aside className="min-w-0 overflow-hidden rounded-3xl bg-[#0A2535] p-5 text-white sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-200">Váš koncept · {product.name}</p>
          <h3 className="mt-3 text-3xl font-semibold">{option}</h3><p className="mt-2 text-white/80">{description}</p>
          {auraScene ? <figure className="mt-5"><img src={auraScene.url} alt="AURA jako solitér v zahradním prostoru" loading="lazy" className="aspect-square w-full object-contain rounded-lg"/><p className="mt-2 text-sm text-white/80">Inspirace pro umístění. Počet a přesnou polohu navrhneme podle vašeho prostoru.</p></figure> : preview.url && <figure className="mt-5"><img src={preview.url} alt={product.name} loading="lazy" className="h-48 w-full rounded-2xl bg-white/95 object-contain p-3"/><figcaption className="mt-2 text-xs text-white/80">{preview.kind==='product'?'Katalogový pohled na model':'Ilustrační pohled · konfigurace dle technických údajů'}</figcaption></figure>}
          <p className="mt-5 text-sm font-semibold">{count} ks</p>
          <div className="product-space-actions">
            <a href="#provozni-rezimy" className="product-space-rezim">Nastavit režim mlžení a spočítat spotřebu <span aria-hidden="true">↓</span></a>
            <Link to={'/poptavka?'+query.toString()} className="product-space-quote">Poptat tuto sestavu <ArrowRight size={18} aria-hidden="true"/></Link>
            <p className="text-xs leading-5 text-white/70">V poptávce stačí kontakt a krátký popis. Fotky a soubory můžete přiložit.</p>
          </div>
        </aside>
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
      </div>
    </div>
  </section>;
}
