import assert from 'node:assert/strict';
import {validate} from './server.mjs';
const base={title:'Home',headline:'Find a home',welcome:'Welcome',greeting:'Welcome {FirstName}',intro:'Intro',wow:'Response',question:'What interests you?',interests:[{label:'Buy',overlay:'{FirstName}, buy',resourceLabel:'Guide',ctaLabel:'Talk'},{label:'Sell',overlay:'{FirstName}, sell',resourceLabel:'Guide',ctaLabel:'Talk'}],buttons:[{label:'Book a call',url:'https://fake.invalid'}],email:'ignored'};
let p=validate(base,'discovery');assert.equal(p.buttons.length,0);assert.equal(p.interests.length,2);assert.equal(p.email,undefined);
p=validate(base,'standard');assert.equal(p.interests.length,0);assert.equal(p.buttons[0].url,undefined);
assert.throws(()=>validate({...base,greeting:'Hello'},'standard'));assert.throws(()=>validate({...base,interests:[base.interests[0],base.interests[0]]},'discovery'));console.log('5 validation checks passed');
