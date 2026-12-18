import test from 'node:test';
import assert from 'node:assert/strict';
import {plan} from './plan.mjs';
test('first creation', () => assert.deepEqual(plan(0,1), [{name:'slot-01', action:'Create'}]));
test('all 49 transitions preserve shared identities', () => {
  for (let a=0; a<=6; a++) for (let b=0; b<=6; b++) {
    const result = plan(a,b);
    assert.equal(result.filter(x => x.action === 'Keep').length, Math.min(a,b));
    assert.deepEqual(result.filter(x => x.action !== 'Remove').map(x => x.name),
      Array.from({length:b}, (_,i) => 'slot-0' + (i+1)));
    assert.equal(result.filter(x => x.action === 'Remove').length, Math.max(0,a-b));
  }
});
test('reject invalid sizes on either side', () => {
  for (const n of [7,-1,1.5,'2',NaN]) {
    assert.throws(() => plan(n,0), RangeError);
    assert.throws(() => plan(0,n), RangeError);
  }
});
