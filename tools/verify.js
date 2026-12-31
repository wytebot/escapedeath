// Static checks over all 500 levels:  node tools/verify.js
const ctx=require('./harness')(`
;globalThis.report=(()=>{const bad=[],names=new Set(),tiers={};
 LEVELS.forEach((l,i)=>{const n=i+1,fail=m=>bad.push(n+': '+m);names.add(l.name);
  if(!(l.end>0))fail('end');
  if(!(l.p[0][0]<=60&&l.p[0][0]+l.p[0][1]>60&&!l.p[0][2]))fail('start ground');
  for(const c of l.c){if(!isSafeSpot({...l,c:l.c.filter(o=>o!==c)},c-20,40,30))fail('unsafe checkpoint '+c);
   for(const t of l.t){const[a,b]=footprint(t);if(c>=a&&c<=b)fail(t[0]+' covers checkpoint '+c)}}
  for(const q of l.q)for(const t of l.t){const[a,b]=footprint(t);if(/spear|dart|drop|ceil|smart|popup|coin/.test(t[0])&&q>=a&&q<=b)fail(t[0]+' covers pillar '+q)}
  const t=tiers[l.tier]??={levels:0,spd:l.spd,minChunks:99,maxChunks:0,checkpoints:0,traps:0};t.levels++;t.traps+=l.t.length;t.checkpoints+=l.c.length;
  if(l.order){t.minChunks=Math.min(t.minChunks,l.order.length);t.maxChunks=Math.max(t.maxChunks,l.order.length)}
  if(!l.c.length)fail('no checkpoints')});
 const layouts=new Set(LEVELS.map(l=>JSON.stringify([l.s.filter(s=>s[4]),l.b]))).size;
 LEVELS.forEach((l,i)=>{if(!l.s.some(s=>s[4])&&!l.b.length)bad.push(i+1+': no raised layer')});
 return{uniqueLayouts:layouts,wallBlades:LEVELS.reduce((n,l)=>n+l.t.filter(t=>t[0]=='wall').length,0),levels:LEVELS.length,uniqueNames:names.size,failures:bad.length,first:bad.slice(0,15),tiers}})();`);
console.log(JSON.stringify(ctx.report,null,1));
process.exit(ctx.report.failures||ctx.report.levels!==500||ctx.report.uniqueNames!==500||ctx.report.uniqueLayouts!==500?1:0);
