// Bot playthrough with the game's own movement and collision code, no special moves.
// node tools/solve.js [firstIndex] [lastIndex]
const ctx=require('./harness')(`
;kill=()=>{P.dead={}};die=()=>{P.dead={}};tone=say=()=>{};
const snap=()=>structuredClone({P,cp,cpY,cpN,clock,time,plats,B,traps,decks});
const load=s=>({P,cp,cpY,cpN,clock,time,plats,B,traps,decks}=structuredClone(s));
const ACT=[[1,0,0],[1,1,0],[1,0,1],[0,0,0],[0,1,0],[-1,0,0],[-1,1,0]];
function solve(i,limit){level=i;L=LEVELS[i];cp=60;cpY=G;cpN=0;time=0;deathsAt=0;trail=[];respawn();
 const heap=[{s:snap(),x:P.x,n:0}],seen=new Set();let best=0,it=0;
 while(heap.length&&it++<limit){let k=0;for(let j=1;j<heap.length;j++)if(heap[j].x-heap[j].n*2>heap[k].x-heap[k].n*2)k=j;
  const node=heap.splice(k,1)[0];
  for(const[d,j,sl]of ACT){load(node.s);trail=[];held.right=d>0;held.left=d<0;held.jump=!!j;
   for(let f=0;f<9&&!P.dead&&P.x<L.end;f++){for(const q in tapped)delete tapped[q];if(!f){tapped.jump=!!j;tapped.slide=!!sl}step(1/60)}
   if(P.dead)continue;if(P.x>=L.end)return[true,L.end];best=Math.max(best,P.x);
   const key=[P.x/12|0,P.y/15|0,P.vy/150|0,P.jumps,clock*3%40|0].join();
   if(!seen.has(key)){seen.add(key);heap.push({s:snap(),x:P.x,n:node.n+1})}}}
 return[false,best|0]}
globalThis.solve=solve;globalThis.N=LEVELS.length;`);
const fail=[],from=+process.argv[2]||0,to=+process.argv[3]||ctx.N;
for(let i=from;i<to;i++){const[ok,x]=ctx.solve(i,12000);if(!ok){fail.push([i+1,x]);console.log('FAIL level',i+1,'reached',x)}}
console.log('tested levels',from+1,'-',to,'fail',fail.length);
