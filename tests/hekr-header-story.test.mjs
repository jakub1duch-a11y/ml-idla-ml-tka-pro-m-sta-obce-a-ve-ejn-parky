import test from 'node:test';
import assert from 'node:assert/strict';
import { headerScrollState as f } from '../src/lib/headerScrollState.js';
const p=(scrollY=0,visible=true,inStory=false)=>({scrollY,visible,inStory});
const r=(top,bottom)=>({top,bottom});
const cases=[
 ['initial',p(),0,r(0,2340),900,true,true],
 ['desktop down',p(100,true,true),600,r(-600,1740),900,true,true],
 ['last sticky frame',p(1300,true,true),1440,r(-1440,900),900,true,true],
 ['tail 1px',p(1440,true,true),2339,r(-2339,1),900,true,true],
 ['story fully out',p(2339,true,true),2340,r(-2340,0),900,false,false],
 ['outside down',p(2340,false,false),2400,r(-2400,-60),900,false,false],
 ['outside up',p(2400,false,false),2390,r(-2390,-50),900,true,false],
 ['re-entry',p(2390,true,false),2300,r(-2300,40),900,true,true],
 ['mobile down',p(100,true,true),800,r(-800,1000),820,true,true],
 ['reduced-motion tail',p(700,true,true),819,r(-819,1),820,true,true],
 ['reduced-motion exit',p(819,true,true),820,r(-820,0),820,false,false],
 ['preference shortened story',p(820,true,true),820,r(-820,-40),820,false,false],
 ['other route down',p(100,true,false),200,null,900,false,false],
 ['other route up',p(200,false,false),100,null,900,true,false],
 ['no movement',p(200,true,false),200,null,900,true,false],
 ['iOS rubberband',p(30,false,false),-3,r(0,1800),820,true,true],
 ['late HOME mount',p(800,false,false),800,r(-800,1000),820,true,true],
 ['story removed while holding scroll',p(800,true,true),800,null,820,false,false],
];
for(const [name,prev,scrollY,heroRect,viewportHeight,visible,inStory] of cases){
 test(name,()=>{const actual=f(prev,{scrollY,heroRect,viewportHeight});assert.equal(actual.visible,visible);assert.equal(actual.inStory,inStory);assert.equal(actual.scrollY,Math.max(0,scrollY));assert.equal(actual.scrolled,Math.max(0,scrollY)>24);});
}
