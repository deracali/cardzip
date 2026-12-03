import assert from "node:assert/strict";
import { randomUUID, webcrypto } from "node:crypto";
import { test } from "node:test";
import {
  clearPortfolioSession,
  getPortfolioSession,
  portfolioApi,
  savePortfolioSession,
} from "./portfolioLocalStore.mjs";

test("local CreatorHub accounts can create requests and administer them without API access", async () => {
  const values = new Map();
  globalThis.window = {
    crypto: { randomUUID, subtle: webcrypto.subtle },
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, String(value)),
      removeItem: (key) => values.delete(key),
    },
  };

  const client = await portfolioApi.signup({
    name: "Taylor Creator",
    handle: "taylor-creates",
    email: "taylor@example.test",
    password: "a-demo-password-123",
  });
  savePortfolioSession(client);
  const signedInClient = await portfolioApi.login({
    email: "TAYLOR@example.test",
    password: "a-demo-password-123",
    role: "client",
  });
  savePortfolioSession(signedInClient);
  await assert.rejects(portfolioApi.adminDashboard(), /admin account is required/);

  const created = await portfolioApi.createReviewRequest({
    goal: "I would like feedback on my portfolio case studies.",
    portfolioUrl: "https://example.test/portfolio",
  });
  assert.equal((await portfolioApi.clientDashboard()).reviewRequests[0].id, created.reviewRequest.id);

  clearPortfolioSession();
  const admin = await portfolioApi.signupAdmin({
    name: "Local Administrator",
    email: "admin@example.test",
    password: "another-demo-password-123",
  });
  savePortfolioSession(admin);
  assert.equal((await portfolioApi.adminDashboard()).stats.requested, 1);
  await portfolioApi.updateReviewRequest(created.reviewRequest.id, "confirmed");
  assert.equal((await portfolioApi.adminDashboard()).reviewRequests[0].status, "confirmed");
  await assert.rejects(
    portfolioApi.signupAdmin({ name: "Second Admin", email: "second@example.test", password: "demo-password-123" }),
    /already been set up/,
  );
  assert.equal(getPortfolioSession().user.role, "admin");
});
