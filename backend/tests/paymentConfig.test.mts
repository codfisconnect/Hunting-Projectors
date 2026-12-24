import test from 'node:test';
import assert from 'node:assert/strict';
// No Razorpay env in test process: must report not-configured (fail closed).
delete process.env.RAZORPAY_KEY_ID;
delete process.env.RAZORPAY_KEY_SECRET;
const { isRazorpayConfigured } = await import('../src/services/paymentService.js');
test('razorpay is not configured without real keys', () => {
  assert.equal(isRazorpayConfigured(), false);
});
