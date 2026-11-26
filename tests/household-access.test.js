import test from "node:test";
import assert from "node:assert/strict";
import { createHouseholdInviteDialog, normalizeHouseholdMembers, requiresExpenseApproval, validateHouseholdInvite } from "../src/features/household/access.js";

test("household invites enforce owner-only role and email validation", () => {
  assert.equal(validateHouseholdInvite({ actorRole: "viewer", email: "a@example.com" }).valid, false);
  assert.equal(validateHouseholdInvite({ actorRole: "owner", email: "bad", role: "viewer" }).valid, false);
  const invite = validateHouseholdInvite({ actorRole: "owner", email: "A@Example.com", role: "editor", accountScope: "private" });
  assert.deepEqual(invite.invite, { email: "a@example.com", role: "editor", accountScope: "private", status: "pending" });
});

test("household members normalize scope and approval thresholds", () => {
  const members = normalizeHouseholdMembers([{ id: 1, email: "a@example.com", role: "viewer", accountScope: "private", status: "pending" }, { id: 2, role: "invalid" }]);
  assert.equal(members.length, 1);
  assert.equal(requiresExpenseApproval(5000, 1000, "editor"), true);
  assert.equal(requiresExpenseApproval(5000, 1000, "owner"), false);
});

test("household invite dialog factory is available for shell integration", () => {
  const Dialog = createHouseholdInviteDialog({ Card: () => null, Button: () => null });
  assert.equal(typeof Dialog, "function");
});
