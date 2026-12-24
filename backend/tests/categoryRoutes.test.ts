import test from 'node:test';
import assert from 'node:assert/strict';
import categoryRouter from '../src/routes/categoryRoutes.js';

test('public category router exposes reads only, no write verbs', () => {
  const methods = new Set<string>();
  for (const layer of (categoryRouter as any).stack) {
    if (layer.route) Object.keys(layer.route.methods).forEach((m) => methods.add(m));
  }
  assert.deepEqual([...methods].sort(), ['get']);
});
