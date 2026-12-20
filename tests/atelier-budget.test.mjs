import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,transfer,minutes} from '../examples/atelier/budget.js'

test('Atelier moves the same 15-minute interval without changing the original schedule',()=>{
 const next=transfer(initial,0,2)
 assert.deepEqual([0,1,2].map(i=>minutes(next,i)),[30,45,45])
 assert.equal(initial[0],0)
 assert.equal(next[0],2)
 assert.equal(transfer(initial,8,1),initial)
 assert.equal(transfer(initial,1,3),initial)
})
