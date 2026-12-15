import test from "node:test";
import assert from "node:assert/strict";
import { requireRole } from "./authMiddleware.js";

test("RBAC allows the required Ward Admin role", () => {
    const middleware = requireRole("ward_admin");
    let nextCalled = false;

    middleware({ user: { role: "ward_admin" } }, {}, () => {
        nextCalled = true;
    });

    assert.equal(nextCalled, true);
});

test("RBAC rejects a Citizen from Ward Admin-only endpoints", () => {
    const middleware = requireRole("ward_admin");

    assert.throws(
        () => middleware({ user: { role: "citizen" } }, {}, () => {}),
        (error) => error.status === 403 && /not allowed/i.test(error.message),
    );
});
