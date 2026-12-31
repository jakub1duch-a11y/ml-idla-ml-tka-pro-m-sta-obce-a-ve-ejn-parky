import React from 'react';
import { ArrowRight } from 'lucide-react';
import '@/styles/bendy-family-r377.css';
import { getVariantRecords } from '@/lib/productVariantMedia.mjs';
const M='https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
export default function BendyFamilyChoice({product,onInquiry}) {
  if(product.slug!=='mlzitko-bendy') return null;
  const exactNames = new Set(getVariantRecords(product).map(row => row.name));
  return <section className="bendy-family-r377" aria-labelledby="bendy-family-title">
    <div className="bf-head">
      <p className="bf-kicker">Rodina BENDY</p>
      <h2 id="bendy-family-title">Dva tvary. Dvě různá místa.</h2>
      <p>Elegantní ohyb do zahrady i do města. Vybereme vhodný tvar podle prostoru, způsobu využití a potřeb návštěvníků.</p>
    </div>
    <div className="bf-choices">
      <article className="bf-panel bf-garden">
        <div className="bf-panel-copy"><p className="bf-kicker">Zahrada a terasa</p><h3>BENDY 60</h3><p>Jemný, kompaktní tvar pro klidovou zónu. Zahradní provedení známe z reálného použití v Nemojově.</p>{onInquiry && exactNames.has('BENDY_60') && <button type="button" className="bf-cta" onClick={()=>onInquiry('BENDY_60')}>Poptat variantu 60 <ArrowRight size={17} aria-hidden="true" /></button>}</div>
        <div className="bf-visual"><img src={M+'eab2827669040d79e42efa3e61d5e779_P08_KAP01_BENDY60-NEMOJOV-R25-REALIZACE_4x5-REAL.webp'} alt="BENDY v zahradě v Nemojově" loading="lazy" decoding="async" /></div>
      </article>
      <article className="bf-panel bf-city">
        <div className="bf-panel-copy"><p className="bf-kicker">Náměstí a pěší zóny</p><h3>BENDY 76</h3><p>Výraznější městský tvar známý z Jičína. Délku horního ramena navrhneme podle potřeb projektu a bezpečného konstrukčního řešení.</p>{onInquiry && exactNames.has('BENDY_76') && <button type="button" className="bf-cta" onClick={()=>onInquiry('BENDY_76')}>Poptat variantu 76 <ArrowRight size={17} aria-hidden="true" /></button>}</div>
        <div className="bf-visual"><img src="/media/reference-stills/r02/jicin-namesti.webp" alt="BENDY na Valdštejnově náměstí v Jičíně" loading="lazy" decoding="async" /></div>
      </article>
    </div>
    <div className="bf-arm">
      <figure><img src="/media/products/bendy-family/long-arm-study-no-mist-r01.webp" alt="BENDY s delším vodorovným ramenem jako možnost projektového návrhu" width="1152" height="864" loading="lazy" decoding="async" /></figure>
      <div><p className="bf-kicker">Městské provedení na míru</p><h3>Rameno podle místa.</h3><p>Delší horní část může být vhodná pro konkrétní prostor. Délku, kotvení a provedení posoudíme společně s ohledem na stabilitu, průchod a bezpečnost.</p><button className="bf-cta" onClick={()=>onInquiry?.()}>Poptat cenu mlžítka <ArrowRight size={17} aria-hidden="true" /></button></div>
    </div>
  </section>;
}
