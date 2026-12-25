import {trace} from './core.mjs';
// Evidence gaps are questions, not findings.
export function echo(input) {
 const result=trace(input);
 const questions=result.unresolved.map(({edge})=>({kind:'missing_source',question:'What primary evidence supports '+edge.from+' — '+edge.relation+' → '+edge.to+'?',edge}));
 const groups=new Map();
 for(const edge of result.edges){
  const key=JSON.stringify([edge.from,edge.to]);
  if(!groups.has(key))groups.set(key,new Set());
  groups.get(key).add(edge.relation);
 }
 for(const [key,relations] of groups)if(relations.size>1){const [from,to]=JSON.parse(key);questions.push({kind:'relationship_distinction',question:'How do the documented relationship types between '+from+' and '+to+' differ?',relations:[...relations]});}
 return {object:'abyss.echo',questions,usage:result.usage,note:'Generated research questions, not verified findings or contradictions.'};
}
export function perturb(input){
 const baseline=trace(input);
 const excluded=baseline.edges.filter(e=>typeof e.source!=='string'||!e.source.trim());
 const scenario=trace({...input,edges:input.edges.filter(e=>typeof e.source==='string'&&e.source.trim())});
 return {object:'abyss.perturbation',assumption:'Exclude edges lacking textual source annotations',baseline,scenario,excluded,lost_nodes:baseline.nodes.filter(n=>!scenario.nodes.includes(n)),note:'Source annotations are not independently verified.'};
}
