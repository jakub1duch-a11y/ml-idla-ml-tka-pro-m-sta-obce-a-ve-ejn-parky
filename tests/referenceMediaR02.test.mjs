import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import { REFERENCE_ROUTE_PAGES } from '../src/lib/reference-route-meta.js';
import { REFERENCE_MEDIA, ZOO_REFERENCE_MEDIA, SISKOVA_RELATED_MEDIA, BENDY_RELATED_MEDIA, MRAK_1414_PHOTOS, MRAK_1414_MEDIA, nextPlayableScene } from '../src/lib/reference-media-r02.js';

test('local curated video and poster files exist, with unique meaningful titles and bounded size', () => {
  for (const scenes of [...Object.values(REFERENCE_MEDIA), SISKOVA_RELATED_MEDIA]) {
    assert.ok(scenes.length > 0);
    assert.equal(new Set(scenes.map(x => x.title)).size, scenes.length);
    for (const scene of scenes) {
      assert.match(scene.poster, /^\/media\/.*\.webp$/);
      assert.ok(existsSync('public' + scene.poster), scene.poster);
      assert.ok(statSync('public' + scene.poster).size < 400_000, scene.poster);
      if (scene.src) {
        if (scene.src !== '/media/optimized/feff82d99_Aura-mlzitko-video-01.webm') assert.match(scene.src, /^\/media\/reference-videos\/r02\/.*\.mp4$/);
        assert.ok(existsSync('public' + scene.src), scene.src);
        assert.ok(statSync('public' + scene.src).size < 6_000_000, scene.src);
      }
    }
  }
});

test('each curated reference matches its own project, not a different garden or city', () => {
  assert.equal(ZOO_REFERENCE_MEDIA.length, 4);
  assert.equal(REFERENCE_MEDIA['6a480e05664f948152611f5f'].filter(x => x.src).length, 2);
  assert.ok(REFERENCE_MEDIA['6a480e05664f948152611f5f'].some(x => x.poster.endsWith('/siskova-confirmed.webp') && !x.src));
  assert.equal(SISKOVA_RELATED_MEDIA.length, 5);
  assert.equal(REFERENCE_MEDIA["6a72947ef1579cba611a2f6b"], MRAK_1414_MEDIA);
  assert.equal(MRAK_1414_PHOTOS.length, 3);
  assert.ok(MRAK_1414_PHOTOS.every(x => !x.src && SISKOVA_RELATED_MEDIA.includes(x)));
  assert.equal(BENDY_RELATED_MEDIA.length, 5);
  assert.ok(BENDY_RELATED_MEDIA.every(x => x.src.includes("/nemojov-")));
  assert.equal(SISKOVA_RELATED_MEDIA.filter(x => x.src).length, 2);
  const palata = REFERENCE_MEDIA['6a480c0da87022c6c9559115'];
  assert.deepEqual(palata.filter(x => x.src).map(x => x.src), ['/media/optimized/feff82d99_Aura-mlzitko-video-01.webm']);
  assert.ok(palata.some(x => !x.src && x.poster.endsWith('/palata-aura-detail.webp')));
  assert.ok(REFERENCE_MEDIA['6a71d1ff57598752eed27bfb'].every(x => x.src.includes('/jicin-')));
  assert.ok(REFERENCE_MEDIA['6ac7164f1b394c252d836779'].some(x => x.poster.endsWith('/nemojov-zemni-vrut.webp') && !x.src));
  assert.ok(REFERENCE_MEDIA['6ac7164f1b394c252d836779'].every(x => x.poster.includes('/nemojov-') && (!x.src || x.src.includes('/nemojov-'))));
});

test('playback advances only through later playable clips and stops at the last one', () => {
  const scenes = [{src:'1'}, {poster:'2'}, {src:'3'}, {poster:'4'}];
  assert.equal(nextPlayableScene(scenes, 0), 2);
  assert.equal(nextPlayableScene(scenes, 2), null);
  assert.equal(nextPlayableScene([{poster:'photo'}], 0), null);
});


test('static reference snapshots have unique direct paths and real local poster assets', () => {
  assert.equal(REFERENCE_ROUTE_PAGES.length, 7);
  const routes = REFERENCE_ROUTE_PAGES.flatMap(page => [page.canonicalPath, ...(page.aliasPaths || [])]);
  assert.equal(new Set(routes).size, routes.length);
  for (const page of REFERENCE_ROUTE_PAGES) {
    assert.ok(existsSync('public' + page.image), page.image);
    assert.ok(page.title && page.description);
  }
  assert.ok(routes.includes('/reference/mlzitko-mrak-materska-skola-siskova'));
  assert.ok(routes.includes('/reference/6a480e05664f948152611f5f'));
});

test('reference hero uses full-bleed verified media with reduced-motion and manual playback controls', () => {
  const component = readFileSync('src/components/reference/ReferenceGalleryHero.jsx', 'utf8');
  assert.match(component, /data-reference-background-hero/);
  assert.match(component, /<video key=\{scene\.src\}/);
  assert.match(component, /muted playsInline/);
  assert.match(component, /absolute inset-0 h-full w-full object-cover/);
  assert.match(component, /prefers-reduced-motion: reduce/);
  assert.match(component, /navigator\.connection\?\.saveData/);
  assert.match(component, /IntersectionObserver/);
  assert.match(component, /visibilitychange/);
  assert.match(component, /aria-pressed=\{active === index\}/);
  assert.match(component, /scene\?\.poster/);
  assert.match(component, /nextPlayableScene\(scenes, active\)/);
  assert.ok(Object.values(REFERENCE_MEDIA).every(scenes => scenes[0].poster));
});

test('Zoo hero swaps first and fourth clips; background wraps to first after final clip', () => {
  assert.deepEqual(ZOO_REFERENCE_MEDIA.map(x => x.src.split('/').at(-1)), [
    'zoo-mrak.mp4', 'zoo-detail.mp4', 'zoo-mlha.mp4', 'zoo-prostor.mp4',
  ]);
  const hero = readFileSync('src/components/reference/ReferenceGalleryHero.jsx', 'utf8');
  assert.match(hero, /else if \(first >= 0 && first !== active\) select\(first\)/);
});

test('Zoo kids video follows the hero on both reference and editorial pages', () => {
  const editorial = readFileSync('src/components/blog/ZooPrahaEditorial.jsx', 'utf8');
  const reference = readFileSync('src/pages/ReferenceDetail.jsx', 'utf8');
  const section = readFileSync('src/components/reference/ZooKidsVideoSection.jsx', 'utf8');
  assert.match(editorial, /storyAnchor="zoo-deti-v-provozu" \/>\s*<ZooKidsVideoSection \/>/);
  assert.match(reference, /\{isZoo && <ZooKidsVideoSection \/>\}/);
  assert.ok(reference.indexOf('{isZoo && <ZooKidsVideoSection />}') > reference.indexOf('{curatedScenes ? <ReferenceGalleryHero'));
  assert.match(section, /ac8584da1_MLZIDLA_ZOO_Praha_REALNE_ZABERY_DETI_IG\.mp4/);
  assert.match(section, /time: '4,10'/);
  assert.match(section, /time: '10,17'/);
  assert.match(section, /controls muted playsInline preload="none"/);
  assert.doesNotMatch(section, /\bautoPlay\b/);
});

test('School detail has a standalone, manually playable video section immediately after hero', () => {
  const reference = readFileSync('src/pages/ReferenceDetail.jsx', 'utf8');
  const section = readFileSync('src/components/reference/SiskovaVideoSection.jsx', 'utf8');
  const schoolVideos = REFERENCE_MEDIA['6a480e05664f948152611f5f'].filter(scene => scene.src);
  assert.deepEqual(schoolVideos.map(s => s.src.split('/').at(-1)), ['siskova-zahrada.mp4', 'siskova-detail.mp4']);
  assert.match(reference, /isSchool \? 'siskova-v-provozu'/);
  assert.match(reference, /\{isSchool && <SiskovaVideoSection \/>\}/);
  assert.ok(reference.indexOf('{isSchool && <SiskovaVideoSection />}') > reference.indexOf('{curatedScenes ? <ReferenceGalleryHero'));
  assert.ok(reference.indexOf('{isSchool && <SiskovaVideoSection />}') < reference.indexOf('id="reference-story"'));
  assert.match(section, /REFERENCE_MEDIA\['6a480e05664f948152611f5f'\]\.filter\(scene => scene\.src\)/);
  assert.match(section, /controls muted playsInline preload="none"/);
  assert.match(section, /aria-label=\{scene.title\}/);
  assert.doesNotMatch(section, /\bautoPlay\b/);
  assert.doesNotMatch(section, /SISKOVA_RELATED_MEDIA/);
});
