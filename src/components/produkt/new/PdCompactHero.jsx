import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Droplets, ExternalLink } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { getLine } from '@/lib/productFamilies';
import { isProductMediaAllowed } from '@/lib/productMediaGuard';
import { getCuratedProductMedia } from '@/lib/curatedProductMedia';
import { base44 } from '@/api/base44Client';
import { responsiveProductSrcSet } from '@/lib/responsiveProductMedia';




function cleanText(value = '') {
  return String(value).
  replace(/<[^>]*>/g, ' ').
  replace(/\s+/g, ' ').
  trim();
}

export default function PdCompactHero({ product }) {
  const [searchParams] = useSearchParams();
  const isMrak = product.slug === 'mlzitko-mrak';
  const selectedMrakVariant = searchParams.get('variant') === 'velky' ? 'velky' : 'maly';
  const quoteVariant = isMrak ? `&varianta=${encodeURIComponent(selectedMrakVariant)}` : '';
  const line = getLine(product);
  const [imageIndex, setImageIndex] = useState(0);
  const [approvedMedia, setApprovedMedia] = useState([]);
  useEffect(() => setImageIndex(0), [product.slug]);
  useEffect(() => {
    let active = true;
    setApprovedMedia([]);
    base44.entities.MediaFile.filter({ product_slug: product.slug }, '-sort_order', 160)
      .then((rows = []) => {
        if (!active) return;
        setApprovedMedia((rows || [])
          .filter((row) => row.product_slug === product.slug && row.media_role === 'render' &&
            typeof row.file_url === 'string' &&
            (/\.(avif|gif|jpe?g|png|webp)([?#]|$)/i.test(row.file_url) || /drive\.google\.com\/thumbnail/i.test(row.file_url)) &&
            isProductMediaAllowed(product, row.file_url, row.file_name, row.media_group))
          .sort((a, b) => Number(Boolean(b.visualization_is_primary)) - Number(Boolean(a.visualization_is_primary)))
        );
      }).catch(() => { if (active) setApprovedMedia([]); });
    return () => { active = false; };
  }, [product.slug]);
  const imageCandidates = [...new Set([
    product.hero_visual_verified ? product.hero_product_image_url : '',
    product.image_url,
    ...approvedMedia.map((media) => media.file_url),
    ...(Array.isArray(product.gallery_urls) ? product.gallery_urls : []),
    ...getCuratedProductMedia(product).map((item) => item.url),
  ].filter((url) => typeof url === 'string' && (/\.(avif|gif|jpe?g|png|svg|webp)(\?|#|$)/i.test(url) || /drive\.google\.com\/thumbnail/i.test(url)) && isProductMediaAllowed(product, url, product.name)))];
  const image = imageCandidates[imageIndex] || '';
  const intro = cleanText(product.short_description || product.description || '');

  return (
    <section id="prehled" className="darwin-product-overview darwin-product-cinematic scroll-mt-28 bg-[#F7FBFD] !px-0">
      <div className="darwin-product-stage mx-auto grid max-w-[1500px] gap-5 px-4 pb-8 pt-[calc(var(--site-header-height,82px)+1rem)] sm:gap-7 sm:px-8 sm:pt-[calc(var(--site-header-height,82px)+1.5rem)] lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-stretch lg:px-12 lg:pb-14 lg:pt-[calc(var(--site-header-height,88px)+2rem)] xl:px-20">
        <div className="darwin-product-copy order-2 min-w-0 flex flex-col justify-center lg:order-1">
          <div className="darwin-product-kicker flex flex-wrap items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[.17em] text-[#0B8EC5]">
            <Link to="/katalog-mlzitek" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#B8D9E8] bg-white px-3 text-xs font-bold tracking-normal text-[#0B5EA8] hover:bg-[#E7F8FC]"><ArrowLeft size={15} aria-hidden="true" /> Zpět do katalogu</Link>
            <span>{line.key === 'mrak' ? 'Mlžítko Mrak' : product.name}</span>
          </div>

          <h1 className="mt-3 max-w-[680px] font-heading break-words text-[clamp(2rem,9vw,5rem)] sm:mt-4 sm:max-w-[680px] font-black leading-[1.02] tracking-[-.06em] text-[#07131D]">
            {product.name}
          </h1>

          <p className="darwin-product-intro mt-3 max-w-xl text-sm leading-6 text-[#5A6B78] sm:mt-5 sm:text-base sm:leading-7">
            {intro || 'Designové mlžítko pro konkrétní prostor. Přesné provedení a technické parametry se řídí ověřenými daty produktu.'}
          </p>



          
          <div className="darwin-product-actions mt-6 grid grid-cols-2 gap-2 sm:mt-7 sm:flex sm:flex-wrap [&>a]:px-3 sm:[&>a]:px-5">
            <Link
              to={`/poptavka?produkt=${encodeURIComponent(product.slug)}${quoteVariant}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#07131D] px-5 py-3 text-sm font-bold text-white transition-transform duration-200 motion-safe:hover:-translate-y-0.5 hover:bg-[#153863] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B8EC5]">
              
              Návrh a cena <ArrowRight size={15} />
            </Link>
            <Link
              to={`/poptavka?produkt=${encodeURIComponent(product.name)}&slug=${encodeURIComponent(product.slug)}${quoteVariant}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-[#CBE4EE] bg-white px-5 py-3 text-sm font-bold text-[#07131D] transition-transform duration-200 motion-safe:hover:-translate-y-0.5 hover:border-[#7CCBD8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B8EC5]">
              
              Vizualizovat v prostoru <ExternalLink size={14} />
            </Link>
          </div>
        </div>

        <div className="darwin-product-media relative order-1 min-w-0 aspect-[4/3] lg:order-2 lg:aspect-auto lg:min-h-[520px] overflow-hidden rounded-[2rem] border border-[#D8E8ED] bg-[radial-gradient(circle_at_70%_18%,#FFFFFF_0%,#EDF8FA_44%,#DCEFF3_100%)]">
          {image ?
          <img
            src={image}
            srcSet={responsiveProductSrcSet(image)}
            sizes="(max-width: 1024px) 100vw, 55vw"
            width={1200}
            height={900}
            decoding="async"
            alt={product.image_alt || `${product.name} — produkt`}
            className="absolute inset-0 h-full w-full object-contain object-center"
            fetchPriority={imageIndex === 0 ? 'high' : 'auto'}
            onError={() => setImageIndex((current) => Math.min(current + 1, imageCandidates.length))} /> :


          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_70%_18%,#FFFFFF_0%,#EDF8FA_44%,#DCEFF3_100%)] px-6 text-center">
            <Droplets size={28} className="text-[#0B8EC5]" aria-hidden="true" />
            <p className="mt-3 text-sm font-semibold text-[#0A2342]">Produktové fotografie připravujeme</p>
            <p className="mt-1 max-w-xs text-xs leading-5 text-[#5A6B78]">Technické informace a možnost poptávky zůstávají dostupné.</p>
          </div>
          }

          {imageCandidates.length > 1 && (
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 overflow-x-auto rounded-2xl border border-white/65 bg-white/90 p-2 shadow-[0_8px_30px_rgba(10,35,66,.08)] backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-auto">
              {imageCandidates.slice(0, 5).map((candidate, index) => (
                <button key={candidate} type="button" onClick={() => setImageIndex(index)}
                  aria-label={`Zobrazit produktový snímek ${index + 1}`}
                  aria-pressed={imageIndex === index}
                  className={`h-12 w-14 shrink-0 overflow-hidden rounded-lg border-2 bg-[#ECF7FA] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007EA3] ${imageIndex === index ? 'border-[#0B8EC5]' : 'border-transparent hover:border-[#A3D9E7]'}`}>
                  <img src={candidate} srcSet={responsiveProductSrcSet(candidate)} sizes="56px" width={56} height={48} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>);

}