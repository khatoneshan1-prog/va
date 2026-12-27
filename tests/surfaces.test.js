import { test } from 'node:test'
import assert from 'node:assert/strict'
import { surface, stride } from '../src/surfaces.js'
test('The villa and drive distinguish all six materials',()=>{
  for (const [x,y,z,kind] of [[0,0,6,'boards'],[2,-3.6,4,'stone'],[-5,3.6,0,'stone'],
    [0,0,22,'gravel'],[1,0,17,'gravel'],[0,0,14.4,'water'],[2.8,0,16,'soil'],[5,0,16,'grass']])
    assert.equal(surface({x,y,z}),kind)
})
test('Crouching shortens the stride, sprinting lengthens it',()=>{
  assert.ok(stride(1,true)<stride(2.79,false))
  assert.ok(stride(2.79,false)<stride(5.39,false))
})
