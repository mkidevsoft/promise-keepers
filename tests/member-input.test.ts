import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizeInvitation,validInvitation} from '../lib/classes/member-input.ts';
test('normalizes copied invitation codes',()=>assert.equal(normalizeInvitation(' abcd-efgh 1234 '),'ABCDEFGH1234'));
test('accepts plain and formatted codes',()=>{assert.ok(validInvitation('ABCDEFGH1234'));assert.ok(validInvitation('abcd-efgh-1234'));});
test('rejects invalid lengths and characters',()=>{for(const code of ['','ABC','ABCDEFGHIJKLM','ABCD!EFGH123','ＡBCDEFGH1234'])assert.equal(validInvitation(code),false);});
