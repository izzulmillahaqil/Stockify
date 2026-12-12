import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { authenticate, allow } from '../src/middleware/auth.js';

function response() {
  return { statusCode: 200, body: null, status(code) { this.statusCode = code; return this; }, json(body) { this.body = body; return this; } };
}

test('rejects requests without an access token', async () => {
  const res=response(); let nextCalled=false;
  await authenticate({headers:{}},res,()=>{nextCalled=true;});
  assert.equal(res.statusCode,401); assert.equal(nextCalled,false);
});

test('rejects invalid access tokens', async () => {
  process.env.JWT_SECRET='test-only-secret';
  const res=response(); let nextCalled=false;
  await authenticate({headers:{authorization:'Bearer invalid'}},res,()=>{nextCalled=true;});
  assert.equal(res.statusCode,401); assert.equal(nextCalled,false);
});

test('enforces role authorization', () => {
  const res=response(); let nextCalled=false;
  allow('ADMIN')({user:{id:3,role:'STAFF'}},res,()=>{nextCalled=true;});
  assert.equal(res.statusCode,403); assert.equal(nextCalled,false);
  allow('ADMIN')({user:{id:3,role:'ADMIN'}},res,()=>{nextCalled=true;});
  assert.equal(nextCalled,true);
});
