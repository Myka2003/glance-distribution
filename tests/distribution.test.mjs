import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shares } from '../component/view.mjs';
test('all categories contribute, not just the largest or first few',()=>{
  const {total,rows}=shares([['a','b','c','d','e','f'],[6,5,2,2,2,2]]);
  assert.equal(total,19);assert.equal(rows[0].percent,'31.6%');
  assert.ok(Math.abs(rows.reduce((s,r)=>s+r.share,0)-1)<1e-12);
});
test('one, none, tiny category and invalid denominators',()=>{
  assert.equal(shares([['a'],[3]]).rows[0].percent,'100%');
  assert.equal(shares([['a'],[0]]).rows[0].percent,'—');
  assert.equal(shares([['a','b'],[1,9000]]).rows[0].percent,'<0.1%');
  for(const x of [null,-1,NaN,Infinity,'3']) assert.throws(()=>shares([['a'],[x]]));
  assert.throws(()=>shares([['a','a'],[1,0]]));
});
test('links are relative query strings, tokens limited to palette',()=>{
  const {rows}=shares([['x','y'],[42,0],['?kind=test','//example.com/'],[5,'red']]);
  assert.deepEqual(rows.map(r=>[r.href,r.color]),[['?kind=test',5],['',1]]);
});
