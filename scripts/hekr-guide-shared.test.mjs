import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {guideVariants} from '../src/components/pruvodce/guideVariantData.js';
import {isApprovedGuideProposal,APPROVED_GUIDE_PROPOSALS} from '../src/components/pruvodce/approvedGuideProposals.js';
test('exact product variants only: TEEPEE has two, not four',()=>{
  const result=guideVariants([{name:'TEEPEE_50',dimensions:'2400 x 1600',profile:'TR50x2 (1.4301)',nozzles:'6'},{name:'TEEPEE_60',dimensions:'2400 x 1600',profile:'TR60x2 (1.4301)',nozzles:'10'}]);
  assert.deepEqual(result.map(x=>[x.label,x.name,x.nozzles]),[['A','TEEPEE_50','6'],['B','TEEPEE_60','10']]);
});
test('fallback preserves unknowns and zero, no phantom variants',()=>{
  assert.deepEqual(guideVariants(null),[]);
  assert.deepEqual(guideVariants([{},null,{name:'M',nozzles:0}]),[{label:'A',name:'M',dimensions:'',profile:'',nozzles:'0'}]);
});
test('approved proposal requires exact slug, public render role and known URL',()=>{
  const url=Object.keys(APPROVED_GUIDE_PROPOSALS).find(k=>APPROVED_GUIDE_PROPOSALS[k]==='teepee');
  assert.ok(url);
  const item={file_url:url,product_slug:'teepee',media_role:'render'};
  assert.equal(isApprovedGuideProposal(item,'teepee'),true);
  assert.equal(isApprovedGuideProposal(item,'mlzitko-bendy'),false);
  assert.equal(isApprovedGuideProposal({...item,media_role:'realization'},'teepee'),false);
  assert.equal(isApprovedGuideProposal({...item,file_url:'https://example.com/unknown.jpg'},'teepee'),false);
});
test('guide uses one shared component, not documentary or reference blocks',()=>{
  const page=fs.readFileSync('src/pages/PruvodceVyberem.jsx','utf8');
  assert.match(page,/picks.map\(\(product, index\) => <GuideRecommendationCard/);
  assert.doesNotMatch(page,/GuideModelGallery|CatalogCard|getReferences|getRealPhotos/);
  assert.doesNotMatch(fs.readFileSync('src/components/pruvodce/useGuideMedia.js','utf8'),/entities.Realizace/);
  const hero=fs.readFileSync('src/components/pruvodce/GuideHeroFilm.jsx','utf8');
  assert.match(hero,/getProductDesignFilm\('mlzitko-bendy'\)/);
  assert.match(hero,/prefers-reduced-motion/);
  assert.match(hero,/poster=\{film.poster\}/);
});
