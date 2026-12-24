import test from 'node:test';
import assert from 'node:assert/strict';
import { OrderService } from '../src/services/orderService.js';
import { rateLimit } from '../src/middleware/rateLimit.js';

test('negative/fractional quantity rejected before DB lookup', async () => {
  const svc = new OrderService();
  await assert.rejects(() => svc.calculateCheckout('u1', { productId: 'p1', quantity: -2 }), /Quantity/);
  await assert.rejects(() => svc.calculateCheckout('u1', { productId: 'p1', quantity: 1.5 }), /Quantity/);
  await assert.rejects(() => svc.calculateCheckout('u1', { productId: 'p1', quantity: 0 }), /Quantity/);
});

test('rate limiter blocks after max', () => {
  const mw = rateLimit({ windowMs: 60000, max: 2 });
  let status = 0; let nexts = 0;
  const req: any = { ip: '1.2.3.4', baseUrl: '/api/auth', path: '/login' };
  const res: any = { setHeader() {}, status(c: number) { status = c; return this; }, json() { return this; } };
  mw(req, res, () => nexts++); mw(req, res, () => nexts++); mw(req, res, () => nexts++);
  assert.equal(nexts, 2); assert.equal(status, 429);
});
