import test from "node:test";
import assert from "node:assert/strict";
import {
    validateLogin,
    validateRegister,
    validateProfileUpdate,
    validateReport,
    validateStatus,
} from "./validator.js";

test("login accepts a valid email and password", () => {
    assert.equal(validateLogin({ email: "citizen@example.com", password: "Password123" }), null);
});

test("login rejects malformed email addresses", () => {
    assert.equal(validateLogin({ email: "not-an-email", password: "Password123" }), "Email is not valid");
});

test("registration accepts valid Citizen details", () => {
    assert.equal(validateRegister({
        full_name: "Sita Sharma",
        email: "sita@example.com",
        password: "Citizen123",
        ward_no: 10,
    }), null);
});

test("registration rejects short passwords and invalid ward numbers", () => {
    assert.match(validateRegister({
        full_name: "Sita Sharma",
        email: "sita@example.com",
        password: "short",
        ward_no: 10,
    }), /at least 8 characters/);
    assert.match(validateRegister({
        full_name: "Sita Sharma",
        email: "sita@example.com",
        password: "Citizen123",
        ward_no: 99,
    }), /Ward number/);
});

test("profile update accepts public profile fields only when valid", () => {
    assert.equal(validateProfileUpdate({
        full_name: "Sita Sharma",
        email: "sita@example.com",
        ward_no: 10,
    }), null);
    assert.match(validateProfileUpdate({
        full_name: "Sita Sharma",
        email: "bad-email",
        ward_no: 10,
    }), /Email is not valid/);
});

test("report CRUD input validation accepts valid report data", () => {
    assert.equal(validateReport({
        category: "pothole",
        title: "Pothole near Tinkune",
        description: "Large pothole near the bus stop",
        latitude: 27.6853,
        longitude: 85.3478,
        ward_no: 9,
    }), null);
});

test("report status validation allows only supported statuses", () => {
    assert.equal(validateStatus({ status: "In Progress" }), null);
    assert.match(validateStatus({ status: "Unknown" }), /Status must be one of/);
});
