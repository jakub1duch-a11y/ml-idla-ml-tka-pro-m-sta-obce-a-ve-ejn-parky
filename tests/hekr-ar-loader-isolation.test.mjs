import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
test('BENDY AR must not initialize on public HOME; CSP stays strict',()=>{
 const app=fs.readFileSync('src/App.jsx','utf8');
 assert.doesNotMatch(app,/^import\s+BendyARPrototype\s+from/m);
 assert.match(app,/lazy\(\(\)\s*=>\s*import\(['"]@\/pages\/BendyARPrototype['"]\)\)/);
 assert.match(app,/path="\/ar\/bendy-single"[^\n]*<Suspense[^\n]*<BendyARPrototype/);
 for(const path of ['index.html','public/_headers']){
  const source=fs.readFileSync(path,'utf8');
  assert.match(source,/script-src/);
  assert.doesNotMatch(source,/'(?:wasm-)?unsafe-eval'/);
 }
});
