import test from "node:test";
import assert from "node:assert/strict";
import { getCurrentPosition, getLocationErrorMessage } from "./geolocation.js";

const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
const originalNavigator = Object.getOwnPropertyDescriptor(globalThis, "navigator");

function setBrowserMocks({ geolocation, permissionState = "prompt" }) {
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      isSecureContext: true,
      location: { hostname: "localhost", protocol: "http:" },
    },
  });
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    value: {
      geolocation,
      permissions: {
        query: async () => ({ state: permissionState }),
      },
    },
  });
}

function restoreBrowserMocks() {
  if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
  else delete globalThis.window;
  if (originalNavigator) Object.defineProperty(globalThis, "navigator", originalNavigator);
  else delete globalThis.navigator;
}

test("explains denied location permission", () => {
  assert.match(getLocationErrorMessage({ code: 1 }), /Location permission is blocked/i);
});

test("explains unavailable device location", () => {
  assert.match(getLocationErrorMessage({ code: 2 }), /Windows Location services/i);
});

test("explains timeout with actionable Windows and Chrome steps", () => {
  const message = getLocationErrorMessage({ code: 3 });
  assert.match(message, /Privacy & security.*Location/i);
  assert.match(message, /Chrome/i);
  assert.match(message, /pin manually/i);
});

test("explains unsupported browsers", () => {
  assert.match(getLocationErrorMessage({ name: "GeolocationNotSupportedError" }), /does not support location/i);
});

test("uses a quick network/cached location request before high accuracy", async () => {
  const attemptedOptions = [];
  let cleared = 0;
  setBrowserMocks({
    geolocation: {
      watchPosition(success, _error, options) {
        attemptedOptions.push(options);
        queueMicrotask(() => success({
          coords: { latitude: 27.7172, longitude: 85.3240, accuracy: 850 },
          timestamp: 123456,
        }));
        return attemptedOptions.length;
      },
      clearWatch() { cleared += 1; },
    },
  });

  try {
    const position = await getCurrentPosition();
    assert.equal(attemptedOptions.length, 1);
    assert.equal(attemptedOptions[0].enableHighAccuracy, false);
    assert.equal(position.latitude, 27.7172);
    assert.equal(position.longitude, 85.324);
    assert.equal(position.accuracy, 850);
    assert.equal(cleared, 1);
  } finally {
    restoreBrowserMocks();
  }
});

test("retries with high accuracy when the quick request times out", async () => {
  const attemptedOptions = [];
  let cleared = 0;
  setBrowserMocks({
    geolocation: {
      watchPosition(success, error, options) {
        attemptedOptions.push(options);
        if (attemptedOptions.length === 1) {
          queueMicrotask(() => error({ code: 3, message: "timeout" }));
        } else {
          queueMicrotask(() => success({
            coords: { latitude: 27.7, longitude: 85.3, accuracy: 20 },
            timestamp: 123456,
          }));
        }
        return attemptedOptions.length;
      },
      clearWatch() { cleared += 1; },
    },
  });

  try {
    const position = await getCurrentPosition();
    assert.equal(attemptedOptions.length, 2);
    assert.equal(attemptedOptions[0].enableHighAccuracy, false);
    assert.equal(attemptedOptions[1].enableHighAccuracy, true);
    assert.equal(position.accuracy, 20);
    assert.equal(cleared, 2);
  } finally {
    restoreBrowserMocks();
  }
});

test("does not retry when location permission is denied", async () => {
  let calls = 0;
  setBrowserMocks({
    permissionState: "denied",
    geolocation: {
      watchPosition() { calls += 1; return 1; },
      clearWatch() {},
    },
  });

  try {
    await assert.rejects(getCurrentPosition(), /Location permission is blocked/i);
    assert.equal(calls, 0);
  } finally {
    restoreBrowserMocks();
  }
});
