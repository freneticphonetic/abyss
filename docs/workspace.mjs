import {trace} from './core.mjs';
export function workspace(input){
 if(!input||input.version!==1||typeof input.title!=='string'||typeof input.notes!=='string')throw Error('Invalid workspace');
 trace(input);
 return {version:1,title:input.title,notes:input.notes,start:input.start,depth:input.depth??3,edges:structuredClone(input.edges??[])};
}
export function layout(nodes){
 const n=nodes.length;
 return nodes.map((name,i)=>({name,x:180+125*Math.cos(2*Math.PI*i/n-Math.PI/2),y:180+125*Math.sin(2*Math.PI*i/n-Math.PI/2)}));
}
