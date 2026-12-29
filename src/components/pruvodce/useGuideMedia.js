import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';

// Pouze návrhová média z veřejného zrcadla, žádné realizace.
export function useGuideMedia(picks) {
  const [renders, setRenders] = useState([]);
  const slugKey = picks.map((product) => product.slug).join('|');

  useEffect(() => {
    if (!slugKey) { setRenders([]); return undefined; }
    let active = true;
    setRenders([]);
    base44.entities.MediaFile.filter({ media_role: 'render', product_slug: { $in: slugKey.split('|') } }, '-sort_order', 200)
      .then((list) => { if (active) setRenders(list || []); })
      .catch(() => { if (active) setRenders([]); });
    return () => { active = false; };
  }, [slugKey]);

  return { renders };
}