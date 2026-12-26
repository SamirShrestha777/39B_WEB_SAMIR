const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

const LOCATION_ATTEMPTS = [
  // On laptops and desktop PCs, network-based location is usually faster than
  // asking the browser to wait for a GPS-quality fix that may not exist.
  { enableHighAccuracy: false, timeout: 9000, maximumAge: 180000 },
  // Retry with a fresh, more precise reading if the quick attempt fails.
  { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 },
];

export function getLocationErrorMessage(error) {
  if (error?.code === 1) {
    return "Location permission is blocked. In Chrome, open the site controls beside the address bar, set Location to Allow, then retry.";
  }
  if (error?.code === 2) {
    return "Your device could not determine a location. Turn on Windows Location services, keep Wi-Fi enabled, and try again.";
  }
  if (error?.code === 3) {
    return "The browser could not get a location before the time limit. On Windows, open Settings → Privacy & security → Location, turn on Location services and desktop-app access, keep Wi-Fi on, and set this site's Location permission to Allow in Chrome. Then retry, or place the pin manually.";
  }
  if (error?.name === "GeolocationNotSupportedError") {
    return "This browser does not support location detection. You can still place the map pin manually.";
  }
  return error?.message || "Could not detect your location. Check browser permissions and device location services, then try again.";
}

function isLocationSecureContext() {
  if (typeof window === "undefined") return false;
  if (window.isSecureContext === true) return true;
  return LOCAL_HOSTS.has(window.location.hostname)
    && ["http:", "https:"].includes(window.location.protocol);
}

async function readPermissionState() {
  if (!navigator.permissions?.query) return "prompt";
  try {
    const permission = await navigator.permissions.query({ name: "geolocation" });
    return permission.state;
  } catch {
    // Safari and some browser configurations do not expose this permission.
    return "prompt";
  }
}

function normalisePosition(position) {
  const latitude = Number(position?.coords?.latitude);
  const longitude = Number(position?.coords?.longitude);
  const accuracy = Number(position?.coords?.accuracy);

  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90
    || !Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    const invalid = new Error("The browser returned invalid coordinates. Please retry or place the pin manually.");
    invalid.code = 2;
    throw invalid;
  }

  return {
    latitude: Number(latitude.toFixed(6)),
    longitude: Number(longitude.toFixed(6)),
    accuracy: Number.isFinite(accuracy) ? Math.round(accuracy) : null,
    timestamp: position.timestamp || Date.now(),
  };
}

/**
 * Resolve from the first usable watchPosition update. watchPosition is used
 * instead of getCurrentPosition so browsers can deliver a cached/network fix
 * while continuing to listen for a device location update.
 */
function requestPosition(options) {
  return new Promise((resolve, reject) => {
    let settled = false;
    let watchId = null;
    let watchdogId = null;

    const cleanup = () => {
      if (watchdogId !== null) clearTimeout(watchdogId);
      if (watchId !== null) navigator.geolocation.clearWatch(watchId);
    };

    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      cleanup();
      callback(value);
    };

    // The browser's own timeout can be delayed while a permission prompt is
    // open, so keep a separate UI watchdog as well.
    watchdogId = setTimeout(() => {
      const timeoutError = new Error("Location request timed out.");
      timeoutError.code = 3;
      finish(reject, timeoutError);
    }, options.timeout + 1500);

    try {
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          try {
            finish(resolve, normalisePosition(position));
          } catch (error) {
            finish(reject, error);
          }
        },
        (error) => finish(reject, error),
        options,
      );
    } catch (error) {
      finish(reject, error);
    }
  });
}

/**
 * Obtain a quick network/cached location first, then retry with high accuracy.
 * Requires HTTPS on deployed sites; localhost is allowed by browsers.
 */
export async function getCurrentPosition() {
  if (typeof navigator === "undefined" || !navigator.geolocation?.watchPosition) {
    const unsupported = new Error("This browser does not support location detection. You can still place the map pin manually.");
    unsupported.name = "GeolocationNotSupportedError";
    throw unsupported;
  }

  if (!isLocationSecureContext()) {
    throw new Error("Location access requires HTTPS or localhost. Open Hamro Sahar using https:// or http://localhost:5173, then allow location access.");
  }

  const permissionState = await readPermissionState();
  if (permissionState === "denied") {
    const denied = new Error(getLocationErrorMessage({ code: 1 }));
    denied.code = 1;
    throw denied;
  }

  let lastError = null;
  for (const options of LOCATION_ATTEMPTS) {
    try {
      return await requestPosition(options);
    } catch (error) {
      lastError = error;
      // Permission denial will not be fixed by another geolocation attempt.
      if (error?.code === 1) break;
    }
  }

  throw new Error(getLocationErrorMessage(lastError));
}
