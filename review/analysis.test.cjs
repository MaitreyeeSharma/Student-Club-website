const assert=require('node:assert/strict')
const analyze=require('./analysis.js')
const sample=[
  {
    "club": "Robotics",
    "room": "B12",
    "start": "13:00",
    "end": "14:30"
  },
  {
    "club": "Design",
    "room": "B12",
    "start": "14:00",
    "end": "15:00"
  },
  {
    "club": "Debate",
    "room": "B12",
    "start": "15:00",
    "end": "16:00"
  }
]
assert.ok(analyze(sample).flat().includes('Design'))
assert.throws(()=>analyze([]))
assert.throws(()=>analyze([{}]))
assert.throws(()=>analyze(Array(501).fill(sample[0])))
assert.equal(analyze([{...sample[0],end:'14:00'},sample[1]])[0][3],'Clear')
