const cost=require('./cost.cjs'), assert=require('node:assert/strict');
assert.equal(cost(300000,950000,3),2200000);
assert.equal(cost(550000,650000,3),1850000);
assert.equal(cost(0,1,1),0);
for(const args of [[-1,1,2],[1,2,0],[1,2,1.5],[Number.MAX_SAFE_INTEGER,1,2]]) assert.throws(()=>cost(...args),RangeError);
console.log('PASS');
