import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { isProductMediaAllowed } from '@/lib/productMediaGuard';
import { responsiveProductSrcSet } from '@/lib/responsiveProductMedia';
import GalleryLightbox from '@/components/GalleryLightbox';

const isImageUrl = (url) => typeof url === 'string' && (/\.(avif|gif|jpe?g|png|webp)([?#]|$)/i.test(url) || /drive\.google\.com\/thumbnail/i.test(url));

function cardTitle(row, index) {
  const suffix = String(row?.name || '').split('·').pop().trim();
  if (suffix && suffix.length <= 28 && suffix.toLowerCase() !== String(row?.name || '').toLowerCase()) return suffix;
  return `Provedení ${index + 1}`;
}

export default function PdKruhModelGallery({ product }) {
  const [media, setMedia] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    let active = true;
    setMedia([]);
    base44.entities.MediaFile.filter({ product_slug: product.slug }, '-sort_order', 40)
      .then((rows = []) => {
        if (!active) return;
        setMedia((rows || []).filter((row) =>
          row.product_slug === product.slug &&
          ['render', 'gallery', 'photo'].includes(row.media_role) &&
          isImageUrl(row.file_url) &&
          isProductMediaAllowed(product, row.file_url, row.file_name, row.media_group)
        ));
      })
      .catch(() => { if (active) setMedia([]); });
    return () => { active = false; };
  }, [product.slug]);

  const cards = useMemo(() => {
    const seen = new Set();
    const list = [];
    const push = (url, title, caption) => {
      if (!isImageUrl(url) || seen.has(url)) return;
      seen.add(url);
      list.push({ url, title, caption });
    };
    media.forEach((row, index) => {
      push(row.file_url, cardTitle(row, index), row.media_role === 'render' ? 'AI vizualizace v prostoru' : 'Fotografie');
    });
    (Array.isArray(product.gallery_urls) ? product.gallery_urls : []).forEach((url, index) => {
      push(url, 'KRUH', `Fotografie · snímek ${index + 1}`);
    });
    push(product.image_url, 'KRUH', 'Studiový snímek');
    return list;
  }, [media, product]);

  if (!cards.length) return null;

  return (
    <section id="galerie" className="scroll-mt-28 bg-[#F7FBFD] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.2em] text-[#0B8EC5]">
          <span className="h-px w-6 bg-[#0B8EC5]" aria-hidden="true" /> Galerie modelů
        </p>
        <h2 className="mt-3 max-w-2xl font-heading text-[clamp(1.8rem,6vw,2.8rem)] font-bold leading-[1.08] tracking-[-.03em] text-[#07131D]">
          KRUH v provedeních a detailech
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#5A6B78]">
          Prohlédněte si jednotlivá provedení, studiové snímky i vizualizace v reálném prostoru. Klepnutím otevřete celou galerii.
        </p>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => (
            <button
              key={card.url}
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group overflow-hidden rounded-[1.5rem] border border-[#D8E8ED] bg-white text-left shadow-[0_8px_30px_rgba(10,35,66,.05)] transition-transform duration-300 motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B8EC5]"
            >
              <span className="block aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_70%_18%,#FFFFFF_0%,#EDF8FA_46%,#DCEFF3_100%)]">
                <img
                  src={card.url}
                  srcSet={responsiveProductSrcSet(card.url)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  width={800}
                  height={600}
                  alt={`${product.name} — ${card.title}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain p-3 transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex items-center justify-between gap-3 border-t border-[#E3EFF4] px-4 py-3">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-[#07131D]">{card.title}</span>
                  <span className="mt-0.5 block truncate text-xs text-[#5A6B78]">{card.caption}</span>
                </span>
                <ArrowUpRight size={16} className="shrink-0 text-[#0B8EC5]" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <GalleryLightbox
          images={cards.map((card) => card.url)}
          initialIndex={openIndex}
          onClose={() => setOpenIndex(null)}
          title="KRUH — galerie modelů"
          subtitle={cards[openIndex]?.title}
          productUsed="MLŽIDLA® KRUH"
        />
      )}
    </section>
  );
}