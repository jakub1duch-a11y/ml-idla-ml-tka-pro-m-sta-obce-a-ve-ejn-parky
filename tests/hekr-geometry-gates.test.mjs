import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import { getProductDesignFilm } from '../src/lib/verifiedProductMotion.js';
import { getVariantMedia } from '../src/lib/productVariantMedia.mjs';
import { isProductMediaAllowed } from '../src/lib/productMediaGuard.js';
import { getProductDesignHero } from '../src/lib/productDesignHero.js';
test('wrong AURA crown removed from scenes, black OSTREV image not used as studio',()=>{
 assert.equal(getProductDesignFilm('aura-mlzitko'),null);
 assert.equal(isProductMediaAllowed({slug:'aura-mlzitko'},'/media/MLZ_R383_AURA_700.webp'),false);
 assert.equal(isProductMediaAllowed({slug:'ostrev-city'},'https://media.base44.com/images/public/id/a4f3f6b43_generated_image.png'),false);
});
test('recognizable inspirational family scenes remain, identified as illustrative',()=>{
 assert.match(getProductDesignFilm('mlzitko-bendy').label,/ilustrační.*technických údajů/);
 assert.match(getProductDesignFilm('mlzitko-steblo').label,/ilustrační.*technických údajů/);
 assert.match(getProductDesignHero('mlzitko-lizatko'),/R042/);
 assert.match(getProductDesignHero('y-armist-tr60'),/R043/);
});
test('R388 may never be reused as exact variant preview even if reintroduced by data',()=>{
 const p={slug:'mlzitko-bendy',variants:[{name:'BENDY_76',image_url:'/media/products/bendy-family/r388-park-den-vizualizace.webp'}]};
 assert.equal(getVariantMedia(p,p.variants[0]).kind,'pending');
});

test('space configuration uses shared guarded preview instead of raw product image',()=>{
 const code=readFileSync('src/components/produkt/avenue/ProductSpaceConfigurator.jsx','utf8');
 assert.match(code,/getProductStudioPreview\(product\)/);
 assert.doesNotMatch(code,/src=\{product.image_url\}/);
});
test('public variant and guide do not render unfinished studio placeholders',()=>{
 const variant=readFileSync('src/components/produkt/simple/ProductVariantPreview.jsx','utf8');
 const guide=readFileSync('src/components/pruvodce/GuideRecommendationCard.jsx','utf8');
 assert.match(variant,/exactImage&&<MediaFrame/);
 assert.doesNotMatch(variant,/připravujeme|ImageOff|data-variant-media=\{good\?/);
 assert.match(guide,/context && <figure/);
 assert.doesNotMatch(guide,/připravujeme/);
});
