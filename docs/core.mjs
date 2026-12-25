export function trace({edges=[],start,depth=3}) {
 if (!Array.isArray(edges)||edges.length>10000||!Number.isInteger(depth)||depth<0||depth>10||typeof start!=="string"||!start.trim()) throw Error("Invalid graph or depth");
 for(const e of edges) if(!e||typeof e.from!=="string"||typeof e.to!=="string"||typeof e.relation!=="string") throw Error("Each edge requires from, to, relation");
 const seen=new Set([start]), found=new Set(); let frontier=[start];
 for(let i=0;i<depth;i++){const next=[]; for(const e of edges){if(frontier.includes(e.from)||frontier.includes(e.to)){found.add(e);for(const n of [e.from,e.to])if(!seen.has(n)){seen.add(n);next.push(n)}}}frontier=next;}
 return {object:"abyss.trace",nodes:[...seen],edges:[...found],unresolved:[...found].filter(e=>typeof e.source!=='string'||!e.source.trim()).map(e=>({edge:e,question:"What evidence supports this relationship?"})),usage:{external_calls:0,cost_usd:0},note:"User-supplied relationships; sources are not independently verified."};
}
