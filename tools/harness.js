// Loads the game script with the browser stubbed out. Used by verify.js and solve.js.
const fs=require('fs'),vm=require('vm'),path=require('path');
module.exports=(extra='')=>{
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const src=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
const stub=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:stub,apply:()=>stub,construct:()=>stub,set:()=>true});
const M=Object.create(Math);const R=+process.env.RAND||0;M.random=()=>R; // 0 = every bluff thorn, top block and wall blade is real: worst case
const ctx={console,Math:M,structuredClone,document:stub,window:stub,Phaser:stub,Audio:stub,AudioContext:stub,localStorage:{},navigator:stub,screen:stub,location:stub,performance,matchMedia:()=>({matches:false}),addEventListener(){},setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},requestAnimationFrame(){},innerWidth:800,innerHeight:450};
vm.createContext(ctx);vm.runInContext(src+extra,ctx);return ctx};
