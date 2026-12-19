// Run with Node 24 from the repository root. No provider or network required.
import test from "node:test";
import assert from "node:assert/strict";
import { rateLimit } from "../src/lib/rateLimit.ts";

test("a two-request allowance counts down to zero", () => {
  assert.equal(rateLimit("counter", 2).remaining, 1);
  const second = rateLimit("counter", 2);
  assert.equal(second.allowed, true);
  assert.equal(second.remaining, 0);
});

test("a full bucket rejects a request without extending the window", () => {
  const first = rateLimit("full", 1);
  assert.deepEqual(rateLimit("full", 1), {
    allowed: false, remaining: 0, resetAt: first.resetAt,
  });
});

test("one client's allowance does not consume another's", () => {
  rateLimit("one", 1);
  assert.equal(rateLimit("one", 1).allowed, false);
  assert.equal(rateLimit("two", 1).allowed, true);
});

test("the first call after expiry gets a fresh allowance", (t) => {
  t.mock.method(Date, "now", () => 1000);
  assert.equal(rateLimit("renew", 1, 500).resetAt, 1500);
  Date.now.mock.mockImplementation(() => 1501);
  assert.equal(rateLimit("renew", 1, 500).allowed, true);
});
