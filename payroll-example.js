// Calculation recovered from the Coolie web asset. The in-memory fixtures and tests are new.
// Run with Node.js. No database, network or installation required.
'use strict';
const assert = require('node:assert/strict');
const worker = {id: 1, teamSize: 2, wagePerDay: 600};
const la = month => month === '2026-12' ? [
  {workerId: 1, status: 'full', dailyTeamSize: 2, advance: 400},
  {workerId: 1, status: 'half', dailyTeamSize: 3},
  {workerId: 1, status: 'absent'},
  {workerId: 2, status: 'full', advance: 1000}
] : [];
const lco = (month,id) => month === '2026-12' && id === 1 ? 100 : 0;

// Original month helpers and calculation
const pym=ym=>{const[y,m]=ym.split('-').map(Number);return{y,m:m-1}};
const dim=(y,m)=>new Date(y,m+1,0).getDate();
function calc(w, ym) {
  const rr = la(ym).filter(r => r.workerId === w.id);
  const carryOver = lco(ym, w.id); // Previous month debt

  let f = 0, h = 0, a = 0, currentAdv = 0;
  let totalManDays = 0;
  for (const r of rr) {
    let dts = r.dailyTeamSize || w.teamSize || 1;
    if (r.status === 'full') { f++; totalManDays += dts; }
    else if (r.status === 'half') { h++; totalManDays += (dts * 0.5); }
    else if (r.status === 'absent') { a++; }
    currentAdv += r.advance || 0;
  }

  const {y, m} = pym(ym); const d = dim(y, m);
  const sal = totalManDays * w.wagePerDay;
  const totalAdv = currentAdv + carryOver; // Add old debt to new advances
  const net = sal - totalAdv; 
  const marked = f + h + a;
  const pct = marked > 0 ? Math.min(Math.round((f + h * .5) / marked * 100), 100) : 0;
  
  return { f, h, a, adv: currentAdv, carryOver, totalAdv, sal, net, days: d, marked, pct, ts: w.teamSize || 1, totalManDays };
}

// Demonstration and regression checks
const report = calc(worker,'2026-12');
assert.equal(report.totalManDays,3.5);
assert.equal(report.sal,2100);
assert.equal(report.totalAdv,500);
assert.equal(report.net,1600);
assert.equal(report.a,1);
assert.equal(report.pct,50);
assert.equal(calc(worker,'2026-11').net,0);
assert.equal(calc({id:2,teamSize:1,wagePerDay:600},'2026-12').net,-400);
console.log('All 8 checks passed. Net wages for example crew: INR',report.net);
