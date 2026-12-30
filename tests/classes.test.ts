import {test} from 'node:test';import assert from 'node:assert/strict';import {classInput,invitationInput,newCode,codeHash,uuid} from '../lib/classes/validation.ts';
test('class validation',()=>{assert.equal(classInput({name:' Test '}).name,'Test');assert.throws(()=>classInput({name:' '}));assert.throws(()=>classInput({is_active:'false'},true));assert.equal(classInput({is_active:false},true).is_active,false)});
test('invitation limits',()=>{assert.deepEqual(invitationInput({}),{days:7,maxUses:30});assert.throws(()=>invitationInput({maxUses:0}));assert.throws(()=>invitationInput({days:1.5}))});
test('code generation and normalization',()=>{const c=newCode();assert.match(c,/^[A-Z0-9]{12}$/);assert.equal(codeHash(c),codeHash(c.toLowerCase()));assert.match(codeHash(c),/^[a-f0-9]{64}$/);assert.throws(()=>codeHash('short'))});
test('identifier validation',()=>{assert.throws(()=>uuid('bad'));assert.equal(uuid('00000000-0000-0000-0000-000000000000'),'00000000-0000-0000-0000-000000000000')});
