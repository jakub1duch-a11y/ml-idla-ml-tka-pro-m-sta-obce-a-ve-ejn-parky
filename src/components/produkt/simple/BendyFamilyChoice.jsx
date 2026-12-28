import React from 'react';
import { ArrowRight } from 'lucide-react';
import '@/styles/bendy-family-r377.css';
import { BENDY_VARIANTS } from '@/lib/bendyVariants';
const M='https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
export default function BendyFamilyChoice({product,onInquiry}) {
  if(product.slug!=='mlzitko-bendy') return null;
  return <section className="bendy-family-r377" aria-labelledby="bendy-family-title">
    <div className="bf-head">
      <p className="bf-kicker">Rodina BENDY</p>
      <h2 id="bendy-family-title">Dvě konstrukční řady BENDY.</h2>
      <p>BENDY RADIUS spojuje dvě velikosti rádiusového ohybu. BENDY RAMENO je samostatný návrh s otočníkem.</p>
    </div>
    <div className="bf-series-label"><p className="bf-kicker">01 · Rádiusový ohyb</p><h3>BENDY RADIUS</h3></div>
    <div className="bf-choices">
      <article className="bf-panel bf-garden">
        <div className="bf-panel-copy"><p className="bf-kicker">Zahrada a terasa</p><h3>{BENDY_VARIANTS.radius60}</h3><p>Jemný, kompaktní rádiusový ohyb pro klidovou zónu. Zahradní provedení známe z reálného použití v Nemojově.</p><button type="button" className="bf-cta" onClick={()=>onInquiry?.(BENDY_VARIANTS.radius60)}>Poptat variantu 60 <ArrowRight size={17} aria-hidden="true" /></button></div>
        <div className="bf-visual"><img src={M+'eab2827669040d79e42efa3e61d5e779_P08_KAP01_BENDY60-NEMOJOV-R25-REALIZACE_4x5-REAL.webp'} alt="BENDY RADIUS 60 v zahradě v Nemojově" loading="lazy" decoding="async" /></div>
      </article>
      <article className="bf-panel bf-city">
        <div className="bf-panel-copy"><p className="bf-kicker">Náměstí a pěší zóny</p><h3>{BENDY_VARIANTS.radius76}</h3><p>Výraznější rádiusový ohyb známý z Jičína. Provedení posoudíme podle potřeb projektu a bezpečného konstrukčního řešení.</p><button type="button" className="bf-cta" onClick={()=>onInquiry?.(BENDY_VARIANTS.radius76)}>Poptat variantu 76 <ArrowRight size={17} aria-hidden="true" /></button></div>
        <div className="bf-visual"><img src="/media/reference-stills/r02/jicin-namesti.webp" alt="BENDY RADIUS 76 na Valdštejnově náměstí v Jičíně" loading="lazy" decoding="async" /></div>
      </article>
    </div>
    <div className="bf-arm">
      <figure><img src="/media/products/bendy-family/long-arm-study-no-mist-r01.webp" alt="Koncepční studie vodorovného ramena BENDY" width="1152" height="864" loading="lazy" decoding="async" /><figcaption>Studie tvaru ramena; technické provedení k ověření.</figcaption></figure>
      <div><p className="bf-kicker">02 · Samostatná konstrukční řada</p><h3>{BENDY_VARIANTS.arm}</h3><p>Varianta s ramenem a otočníkem, oddělená od BENDY RADIUS 60 a 76. Konkrétní mechanické provedení, rozměry, ukotvení a bezpečnostní podmínky potvrdíme podle technického zadání.</p><button type="button" className="bf-cta" onClick={()=>onInquiry?.(BENDY_VARIANTS.arm)}>Poptat BENDY RAMENO <ArrowRight size={17} aria-hidden="true" /></button></div>
    </div>
  </section>;
}
