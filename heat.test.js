const A=require('./arena'),assert=require('node:assert/strict');
let s=A.create();s.spawn=100;s.mote.x=s.player.x;s.mote.y=s.player.y;
A.step(s,.01,{pulse:true});assert.equal(s.mote.pulse,0);
s.mote.cargo=3;A.step(s,.01);assert.equal(s.mote.heat,30);assert.equal(s.bank,3);
s.mote.cargo=1;s.player.hp=20;A.step(s,.01,{pulse:true});assert.equal(s.mote.heat,5);assert.equal(s.mote.cargo,1);assert.equal(s.player.hp,20);assert.ok(s.mote.away>0);
for(let i=0;i<30;i++)A.step(s,.05,{pulse:true});assert.equal(s.mote.cargo,0);assert.equal(s.player.hp,28);assert.equal(s.mote.heat,15);assert.equal(s.bank,4);
s.mote.heat=95;s.mote.cargo=2;A.step(s,.01);assert.equal(s.mote.heat,100);console.log('PASS: HEAT threshold, delivery accounting, cooldown, exclusive companion activity, cap');
