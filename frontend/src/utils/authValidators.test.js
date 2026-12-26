import test from "node:test";
import assert from "node:assert/strict";
import {
  validateLogin,
  validateRegistration,
  validateProfileUpdate,
} from "./authValidators.js";

test("login validation accepts valid credentials", () => {
  assert.equal(validateLogin({ email: "citizen@example.com", password: "Password123" }), "");
});

test("login validation rejects an invalid email", () => {
  assert.match(validateLogin({ email: "invalid-email", password: "Password123" }), /valid email/i);
});

test("registration validation checks password confirmation", () => {
  assert.equal(validateRegistration({
    full_name: "Sita Sharma",
    email: "sita@example.com",
    password: "Citizen123",
    confirm_password: "Citizen123",
    ward_no: "10",
    avatar: { type: "image/png", size: 1024 },
  }), "");
  assert.match(validateRegistration({
    full_name: "Sita Sharma",
    email: "sita@example.com",
    password: "Citizen123",
    confirm_password: "Different123",
  }), /do not match/i);
});

test("registration validation rejects weak passwords and invalid wards", () => {
  assert.match(validateRegistration({
    full_name: "Sita Sharma",
    email: "sita@example.com",
    password: "short",
    confirm_password: "short",
  }), /8 and 72/);
  assert.match(validateRegistration({
    full_name: "Sita Sharma",
    email: "sita@example.com",
    password: "Citizen123",
    confirm_password: "Citizen123",
    ward_no: "99",
    avatar: { type: "image/png", size: 1024 },
  }), /Ward number/i);
});

test("profile validation rejects malformed account details", () => {
  assert.equal(validateProfileUpdate({
    full_name: "Sita Sharma",
    email: "sita@example.com",
    ward_no: "10",
  }), "");
  assert.match(validateProfileUpdate({
    full_name: "Sita Sharma",
    email: "invalid-email",
    ward_no: "10",
  }), /valid email/i);
});
