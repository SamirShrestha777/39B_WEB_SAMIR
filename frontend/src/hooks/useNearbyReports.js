import { useEffect, useState } from "react";
import reportController from "../api/reports.js";
import { DEFAULT_MAP_CENTER } from "../utils/reportHelpers.js";
import { getCurrentPosition } from "../utils/geolocation.js";

export const RADIUS_KM = 3;
const LOCATION_KEY = "hamro-sahar-location";
const NO_FILTERS = { category: "", status: "", ward_no: "" };

function savedLocation() {
  try {
    const point = JSON.parse(localStorage.getItem(LOCATION_KEY));
    return Number.isFinite(point?.latitude) && Number.isFinite(point?.longitude) ? point : null;
  } catch {
    return null;
  }
}

export function useNearbyReports(user) {
  const [reports, setReports] = useState([]);
  const [filters, setFilters] = useState({ category: "", status: "", ward_no: "" });
  const [center, setCenter] = useState(DEFAULT_MAP_CENTER);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [locationMessage, setLocationMessage] = useState("");
  const [userLocation, setUserLocation] = useState(null);
  const [locating, setLocating] = useState(false);
  const [picking, setPicking] = useState(false);


  // Citizens see issues within 3 km. Choosing any filter searches everywhere.
  async function loadReports(nextFilters = filters, position = userLocation) {
    const searching = Object.values(nextFilters).some(Boolean);
    const everywhere = searching || user?.role === "ward_admin";
    setError("");
    if (!everywhere && !position) {
      setReports([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      if (everywhere) {
        const data = await reportController.list(nextFilters);
        setReports(Array.isArray(data) ? data : []);
      } else {
        const [near, mine] = await Promise.all([
          reportController.nearby({ lat: position.latitude, lng: position.longitude, radius_km: RADIUS_KM }),
          reportController.mine(),
        ]);
        // A person's own reports stay visible at any distance.
        const own = Array.isArray(mine) ? mine : mine?.reports || [];
        const byId = new Map([...(near.reports || []), ...own].map((item) => [item.report_id, item]));
        setReports([...byId.values()]);
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  function showAround(position, message) {
    setUserLocation(position);
    setCenter([position.latitude, position.longitude]);
    setLocationMessage(message);
    setPicking(false);
    try { localStorage.setItem(LOCATION_KEY, JSON.stringify(position)); } catch { /* storage unavailable */ }
    loadReports(filters, position);
  }

  async function handleNearby() {
    if (locating) return;
    setLocating(true);
    setLocationMessage("Detecting your location…");
    try {
      const position = await getCurrentPosition();
      showAround(position, `Showing issues within ${RADIUS_KM} km of your location.`);
    } catch (locationError) {
      const last = userLocation || savedLocation();
      if (last) {
        showAround(last, `Location is off. Showing issues within ${RADIUS_KM} km of your last location.`);
      } else {
        setLocationMessage(locationError.message || "Could not detect your location.");
        setLoading(false);
      }
    } finally {
      setLocating(false);
    }
  }

  useEffect(() => { handleNearby(); }, []);

  function applyFilter(key, value) {
    const next = { ...filters, [key]: value };
    setFilters(next);
    loadReports(next);
  }

  const searching = Object.values(filters).some(Boolean);
  const needsLocation = !userLocation && !searching && !locating && user?.role !== "ward_admin";

  function resetFilters() {
    setFilters(NO_FILTERS);
    loadReports(NO_FILTERS);
  }

  return { reports, filters, center, loading, error, locationMessage, userLocation, locating, picking, setPicking, searching, needsLocation, showAround, handleNearby, applyFilter, resetFilters };
}
