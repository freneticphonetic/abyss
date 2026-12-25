import {test} from 'node:test';
import assert from 'node:assert/strict';
import {workspace,layout} from '../docs/workspace.mjs';
test('workspace preserves evidence and notes without aliasing',()=>{const a={version:1,title:'Inquiry',notes:'Question',start:'A',edges:[{from:'A',to:'B',relation:'funds',source:'record'}]};const b=workspace(a);assert.equal(b.edges[0].source,'record');assert.equal(b.notes,'Question');b.edges[0].source='changed';assert.equal(a.edges[0].source,'record');assert.equal(b.depth,3)});
test('invalid workspace rejected',()=>assert.throws(()=>workspace({version:2})));
test('layout handles empty and finite positions',()=>{assert.deepEqual(layout([]),[]);assert.ok(layout(['A','B']).every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)))});
