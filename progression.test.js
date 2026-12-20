const assert=require('node:assert/strict'), A=require('./arena');
function clear(s){s.mode='gate';assert(A.next(s));}
let s=A.create(1);clear(s);assert.equal(s.record,1);assert.equal(s.maxHp,100);clear(s);assert.equal(s.record,2);assert.equal(s.earned,2);assert.equal(s.maxHp,100);
for(let i=0;i<1000;i++){let r=A.create(i,s.record);assert.equal(r.maxHp,104);clear(r);clear(r);assert.equal(r.record,2);assert.equal(r.earned,0);assert.equal(r.maxHp,104);assert.equal(A.next(r),false);}
let r=A.create(1,2);clear(r);clear(r);clear(r);assert.equal(r.record,3);assert.equal(r.maxHp,104);assert.equal(A.create(1,r.record).maxHp,106);assert.equal(A.create(1,999).maxHp,140);assert.equal(A.create(1,NaN).maxHp,100);console.log('PASS: 1000 repeat-run farming checks, deferred rewards, cap and invalid record');
