import test from 'node:test';
import assert from 'node:assert/strict';
import { createTransaction } from '../src/services/stock.js';

test('rejects zero, negative and non-integer stock quantities before database access',async()=>{
  for(const quantity of [0,-1,1.5,'abc']) await assert.rejects(()=>createTransaction({productId:1,type:'STOCK_IN',quantity,userId:1}),{status:400});
});
test('rejects unknown transaction types before database access',async()=>{
  await assert.rejects(()=>createTransaction({productId:1,type:'ADJUST',quantity:1,userId:1}),{status:400});
});
