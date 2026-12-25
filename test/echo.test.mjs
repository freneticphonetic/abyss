import {test} from 'node:test';
import assert from 'node:assert/strict';
import {echo,perturb} from '../docs/echo.mjs';
const input={start:'A',edges:[{from:'A',to:'B',relation:'funds',source:'example'},{from:'B',to:'C',relation:'owns'}]};
test('echo exposes missing evidence without inventing findings',()=>{const r=echo(input);assert.equal(r.questions.length,1);assert.equal(r.questions[0].kind,'missing_source');assert.equal(r.usage.external_calls,0)});
test('perturb isolates dependence on unannotated edges',()=>{const r=perturb(input);assert.deepEqual(r.lost_nodes,['C']);assert.equal(r.excluded.length,1);assert.equal(input.edges.length,2)});
test('multiple relationship types are questions not contradictions',()=>{const r=echo({start:'A',edges:[{from:'A',to:'B',relation:'funds',source:'x'},{from:'A',to:'B',relation:'owns',source:'y'}]});assert.equal(r.questions[0].kind,'relationship_distinction')});
