import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, Loader, PlayCircle, Sparkles } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { mistGuides, guideImage } from '@/lib/mistGuides';
import { setSEO } from '@/lib/seo';
import LeadMagnetPopup from '@/components/blog/LeadMagnetPopup';
import BlogVideoShowcase from '@/components/blog/BlogVideoShowcase';
import YouTubeChannelVideos from '@/components/blog/YouTubeChannelVideos';
import BlogMagazinePortals from '@/components/blog/BlogMagazinePortals';
import BlogVisualInspiration from '@/components/blog/BlogVisualInspiration';
import BlogSocialSection from '@/components/blog/BlogSocialSection';
import MagazineEditorialOpening from '@/components/blog/MagazineEditorialOpening';
import ReviewsSection from '@/components/reviews/ReviewsSection';

const normalize = text => String(text || '').toLocaleLowerCase('cs').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const CATEGORY_LABELS = {
  inspirace: 'Inspirace',
  realizace: 'Realizace',
  technika: 'Technologie',
  novinky: 'Novinky',
};

const CATEGORY_FILTERS = [
  ['all', 'Vše'],
  ['novinky', 'Novinky'],
  ['realizace', 'Realizace'],
  ['inspirace', 'Inspirace'],
  ['technika', 'Technologie'],
  ['videa', 'Video'],
];

const TOPIC_FILTERS = [
  ['all', 'Všechna témata'],
  ['mesta', 'Města a obce'],
  ['sport', 'Sportoviště'],
  ['skoly', 'Školy a školky'],
];

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('cs-CZ', { year: 'numeric', month: 'short', day: 'numeric' });
}

function matchesTopic(post, topic) {
  if (!topic || topic === 'all') return true;
  const haystack = [
    post?.title,
    post?.perex,
    post?.content,
    post?.location_context,
    ...(post?.tags || []),
    ...(post?.related_product_slugs || []),
  ].filter(Boolean).join(' ').toLowerCase();

  if (topic === 'mesta') return /měst|mesto|město|obec|náměst|park|promenád|veřejn/.test(haystack);
  if (topic === 'sport') return /sport|stadion|hřišt|koupališt|areál/.test(haystack);
  if (topic === 'skoly') return /škol|skol|školk|skolk|dětsk|detsk|hřišt|hrist/.test(haystack);
  return true;
}

function ArticleCard({ post, views = 0, large = false }) {
  const hasVideo = (post.related_links || []).some((item) => /^Video realizace/i.test(item?.label || ''));
  return (
    <Link to={`/blog/${post.slug || post.id}`} className="group block h-full overflow-hidden rounded-[24px] border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-xl">
      <div className={`overflow-hidden bg-slate-100 ${large ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
        {post.image_url ? (
          <div className="relative h-full w-full">
            <img src={post.image_url} alt={post.image_alt || post.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]" loading={large ? 'eager' : 'lazy'} />
            {hasVideo && <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#061f2b]/90 px-4 py-2 text-xs font-semibold text-white shadow-lg"><PlayCircle size={18} /> Přehrát video</span>}
          </div>
        ) : (
          <div className="flex h-full items-center justify-center bg-[#EAF3F5] text-[#0B6B7A]"><Sparkles size={28}/></div>
        )}
      </div>
      <div className={large ? 'p-7 sm:p-8' : 'p-5'}>
        <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[.13em] text-slate-400">
          <span className="text-[#0B6B7A]">{CATEGORY_LABELS[post.category] || post.category || 'Blog a novinky'}</span>
          {post.published_date && <><span>·</span><span>{formatDate(post.published_date)}</span></>}
          {views > 0 && <><span>·</span><span className="inline-flex items-center gap-1"><Eye size={10}/>{views.toLocaleString('cs-CZ')}</span></>}
        </div>
        <h3 className={`mt-3 font-heading leading-[1.08] tracking-[-.025em] text-[#0A1628] transition group-hover:text-[#0B6B7A] ${large ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>{post.title}</h3>
        {post.perex && <p className={`mt-3 line-clamp-3 leading-6 text-slate-500 ${large ? 'text-base' : 'text-sm'}`}>{post.perex}</p>}
        <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-slate-900">Číst článek <ArrowRight size={13}/></span>
      </div>
    </Link>
  );
}

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('sekce') || 'all';
  const topic = searchParams.get('tema') || 'all';
  const editorial = category === 'all' && topic === 'all';
  const [search, setSearch] = useState('');
  const [guideCategory, setGuideCategory] = useState('Vše');
  const term = normalize(search.trim());
  const guides = mistGuides.filter(guide =>
    (guideCategory === 'Vše' || guide.cat === guideCategory) &&
    normalize([guide.title,guide.lead,guide.cat,...guide.parts.flat()].join(' ')).includes(term)
  );
  const [posts, setPosts] = useState([]);
  const [viewCounts, setViewCounts] = useState({});
  const [visuals, setVisuals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSEO({
      title: 'Blog a novinky MLŽIDLA® | Realizace, inspirace a technologie',
      description: 'Blog a novinky o mlžítkách: nové produkty, realizace, inspirace pro města, sportoviště, školy, školky, video a návrhové vizualizace.',
      canonicalPath: '/blog',
      robots: 'index, follow',
    });

    Promise.all([
      base44.entities.BlogPost.list('-published_date'),
      base44.entities.BlogPostView.list('-viewed_date', 5000).catch(() => []),
      base44.entities.MediaFile.list('-created_date', 500).catch(() => []),
    ]).then(([items, views, media]) => {
      setPosts((items || []).filter((p) => p.published));
      setViewCounts((views || []).reduce((map, view) => {
        if (view?.post_id) map[view.post_id] = (map[view.post_id] || 0) + 1;
        return map;
      }, {}));
      setVisuals((media || []).filter((m) => m.media_role === 'render').slice(0, 12).map((m) => ({
        id: m.id,
        image_url: m.file_url,
        title: m.file_name,
        product_slug: m.product_slug,
        product_name: m.media_group,
        configuration: 'návrhová inspirace',
        environment: 'MLŽIDLA®',
      })));
    }).catch(() => setPosts([])).finally(() => setLoading(false));
  }, []);

  const visible = useMemo(() => posts.filter((post) => {
    const categoryOk = category === 'all' || post.category === category || (category === 'videa' && (post.related_links || []).some((item) => /^Video realizace/i.test(item?.label || '')));
    return categoryOk && matchesTopic(post, topic) && normalize([post.title,post.perex,post.content,post.tags].join(' ')).includes(term);
  }), [posts, category, topic, term]);


  const featured = visible[0];
  const rest = visible.slice(1);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#FCFDFD] pt-[var(--site-header-height,82px)]">
      {editorial && <MagazineEditorialOpening />}
      <section id="interaktivni-clanky" className="mx-auto max-w-7xl px-5 pb-8 pt-8 sm:px-7 lg:px-10 lg:pt-12">
        {editorial ? <h2 className="font-heading text-3xl font-bold tracking-[-.045em] text-[#112f3b] sm:text-5xl">Průvodce mlžením</h2> : <h1 className="font-heading text-4xl font-bold tracking-[-.045em] text-[#112f3b] sm:text-6xl">Blog o mlžení</h1>}
        <p className="mt-3 text-base leading-7 text-slate-600">Vyzkoušejte si postupy z článků přímo v simulátoru nebo prozkoumejte realizace a novinky.</p>
        <div className="my-6 flex flex-wrap items-center justify-between gap-4">
          <input type="search" aria-label="Hledat v článcích" value={search} onChange={event => setSearch(event.target.value)} placeholder="Hledat v článcích" className="min-h-12 w-full max-w-sm rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 focus:ring-2 focus:ring-cyan-600" />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Témata interaktivních článků">
            {['Vše','Umístění','Řízení','Provoz'].map(label => (
              <button type="button" key={label} aria-pressed={guideCategory === label} onClick={() => setGuideCategory(label)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${guideCategory === label ? 'border-[#112f3b] bg-[#112f3b] text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-600'}`}>{label}</button>
            ))}
          </div>
        </div>
        <div className="mb-7 flex flex-wrap gap-3">
          <a className="rounded-full bg-[#00798b] px-5 py-3 text-sm font-bold text-white" href="/aplikace/mlha-ve-vetru.html">Mlha ve větru</a>
          <a className="rounded-full border border-[#00798b] px-5 py-3 text-sm font-bold text-[#006878]" href="/aplikace/mlha-ve-vetru.html#cyklus">Chytré mlžení</a>
          <a className="px-3 py-3 text-sm font-semibold text-slate-700 underline underline-offset-4" href="#novinky">Realizace a novinky</a>
        </div>
        <h2 className="sr-only">Interaktivní články o mlžení</h2>
        <div className="grid gap-x-6 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {guides.map(guide => (
            <Link to={'/blog/'+guide.slug} key={guide.slug} className="group block">
              <div className="aspect-[8/5] overflow-hidden rounded-[18px]"><img src={guideImage(guide)} alt={guide.alt} loading="lazy" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"/></div>
              <p className="mb-2 mt-4 text-sm font-semibold text-[#006878]">{guide.cat} · {guide.image === 'jicin' ? 'Jičín' : guide.real ? 'Fotografie' : 'Vizualizace'}</p>
              <h3 className="text-xl font-bold leading-tight tracking-tight text-[#112f3b] group-hover:text-[#00798b]">{guide.title}</h3>
              <p className="mt-2 leading-6 text-slate-600">{guide.lead}</p>
            </Link>
          ))}
        </div>
        {!guides.length && <p role="status" className="text-slate-700">Žádný interaktivní článek neodpovídá výběru. <button className="underline" onClick={() => {setSearch(''); setGuideCategory('Vše');}}>Zrušit filtry</button></p>}
      </section>

      {!term && <section className="mx-auto max-w-7xl px-5 py-10 sm:px-7 lg:px-10"><Link to="/blog/zazimovani-mlzitek" className="group grid overflow-hidden rounded-[28px] border border-cyan-100 bg-[#EAF5F7] md:grid-cols-[.9fr_1.1fr]"><div className="flex flex-col justify-center p-7 sm:p-10"><span className="text-xs font-bold uppercase tracking-[.18em] text-cyan-800">Aktuálně · servis a údržba</span><h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-[#0A1628] sm:text-4xl">Zazimování mlžítek: připravte své mlžítko na zimu</h2><p className="mt-4 leading-7 text-slate-600">Jak bezpečně vypustit vodu, profouknout rozvody a ochránit technologii před mrazem. Odborný servis nebo vlastní údržba podle manuálu.</p><span className="mt-6 inline-flex items-center gap-2 font-semibold text-cyan-800">Přečíst článek <ArrowRight size={17}/></span></div><div className="relative grid min-h-[260px] place-items-center overflow-hidden bg-[#082B44]"><img className="h-[360px] w-full object-cover object-[50%_43%] md:h-full md:max-h-[450px]" src="https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/16f916538a3d1e816d152859dd59dc0e_nano-winter.webp" alt="Návrhová studie mlžítka v zimní zahradě" loading="lazy"/><span className="absolute bottom-3 right-3 rounded-full bg-[#082B44]/90 px-3 py-1 text-xs text-white">Návrhová studie</span></div></Link></section>}

      {!term && <BlogMagazinePortals />}

      <section id="novinky" className="sticky top-[68px] scroll-mt-24 z-30 border-y border-slate-200 bg-white/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3 sm:px-7 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CATEGORY_FILTERS.map(([value, label]) => (
              <button key={value} onClick={() => updateFilter('sekce', value)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${category === value ? 'bg-[#071A2F] text-white' : 'border border-slate-200 bg-white text-slate-500 hover:border-cyan-300 hover:text-[#0B6B7A]'}`}>{label}</button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TOPIC_FILTERS.map(([value, label]) => (
              <button key={value} onClick={() => updateFilter('tema', value)} className={`shrink-0 rounded-full px-3.5 py-2 font-mono text-[9px] uppercase tracking-[.1em] transition ${topic === value ? 'bg-cyan-50 text-[#0B6B7A] ring-1 ring-cyan-200' : 'text-slate-400 hover:text-slate-700'}`}>{label}</button>
            ))}
          </div>
        </div>
      </section>

      {category === 'videa' && !term ? (
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7 lg:px-10"><YouTubeChannelVideos /><BlogVideoShowcase /></div>
      ) : loading ? (
        <div className="flex justify-center py-24"><Loader size={26} className="animate-spin text-slate-300"/></div>
      ) : (
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-7 lg:px-10">
          <div className="mb-8 flex items-end justify-between gap-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#0B6B7A]">Výběr redakce</p>
              <h2 className="mt-2 font-heading text-3xl tracking-[-.035em] text-[#0A1628] sm:text-4xl">{category === 'all' ? 'Nejnovější z blogu a novinek.' : CATEGORY_LABELS[category] || 'Blog a novinky'}</h2>
            </div>
            <span className="hidden font-mono text-[10px] uppercase tracking-[.13em] text-slate-400 sm:block">{visible.length} článků</span>
          </div>

          {visible.length === 0 ? <p className="rounded-2xl border border-dashed border-slate-200 py-16 text-center text-sm text-slate-400">Pro tuto kombinaci zatím není publikovaný článek.</p> : (
            <>
              <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
                {featured && <motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><ArticleCard post={featured} views={viewCounts[featured.id] || 0} large/></motion.div>}
                <div className="grid gap-5">
                  {rest.slice(0,2).map((post) => <ArticleCard key={post.id} post={post} views={viewCounts[post.id] || 0}/>)}
                </div>
              </div>
              {rest.length > 2 && <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{rest.slice(2).map((post) => <ArticleCard key={post.id} post={post} views={viewCounts[post.id] || 0}/>)}</div>}
            </>
          )}
        </section>
      )}

      {!term && <BlogVisualInspiration items={visuals} />}

      {!term && category !== 'videa' && (
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-7 lg:px-10">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#0B6B7A]">Video a inspirace</p><h2 className="mt-2 font-heading text-3xl tracking-[-.035em] text-[#0A1628] sm:text-4xl">Mlžítka v pohybu.</h2></div>
            <Link to="/blog?sekce=videa" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B6B7A]">Všechna videa <ArrowRight size={14}/></Link>
          </div>
          <YouTubeChannelVideos compact />
          <BlogVideoShowcase limit={6} />
        </section>
      )}

      {editorial && !term && <ReviewsSection />}
      <BlogSocialSection />
      <LeadMagnetPopup />
    </div>
  );
}