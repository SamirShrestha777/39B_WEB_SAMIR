export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Your browser does not support location access."));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      (error) => reject(new Error(
        error.code === error.PERMISSION_DENIED
          ? "Location permission was denied. You can still place the pin manually."
          : "Could not get your location. Try placing the pin manually."
      )),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 },
    );
  });
}
