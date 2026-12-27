import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';

// Fotografie realizací a schválené vizualizace (veřejné zrcadlo MediaFile) pro doporučené modely.
export function useGuideMedia(picks) {
  const [realizace, setRealizace] = useState([]);
  const [renders, setRenders] = useState([]);
  const slugKey = picks.map((product) => product.slug).join('|');

  useEffect(() => {
    base44.entities.Realizace.filter({ published: true }).then((list) => setRealizace(list || []));
  }, []);

  useEffect(() => {
    if (!slugKey) { setRenders([]); return undefined; }
    let active = true;
    base44.entities.MediaFile.filter({ media_role: 'render', product_slug: { $in: slugKey.split('|') } }, '-sort_order', 200)
      .then((list) => { if (active) setRenders(list || []); });
    return () => { active = false; };
  }, [slugKey]);

  return { realizace, renders };
}