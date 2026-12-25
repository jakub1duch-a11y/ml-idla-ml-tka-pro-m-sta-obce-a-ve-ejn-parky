import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {productInquiry} from '@/lib/collectionJourney.mjs';
export default function ProductNextStep({product,onInquiry,actionLabel}){
 return <section aria-labelledby="product-next-step-title" className="bg-secondary px-5 py-12 text-secondary-foreground sm:px-8 lg:px-10"><div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-accent">Od modelu k vašemu místu</p><h2 id="product-next-step-title" className="mt-3 max-w-3xl font-bold text-secondary-foreground">Máte místo pro {product.name}?</h2><p className="mt-4 max-w-xl leading-7 text-secondary-foreground/85">Pošlete nám fotografii, požadované umístění a dostupný přívod vody. Ověříme vhodné provedení, kotvení a možnosti řízení.</p></div>{onInquiry?<button type="button" className="ds-btn-primary-dark inline-flex" onClick={onInquiry}>{actionLabel || "Poptat zvolenou sestavu"} <ArrowRight size={17} aria-hidden="true"/></button>:<Link to={productInquiry(product.slug)} className="ds-btn-primary-dark inline-flex">Poptat tento model <ArrowRight size={17} aria-hidden="true"/></Link>}</div></section>
}
