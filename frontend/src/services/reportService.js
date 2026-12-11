import { apiRequest } from "./apiClient.js";

function toQuery(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") query.set(key, String(value));
  });
  const encoded = query.toString();
  return encoded ? `?${encoded}` : "";
}

export const reportService = {
  list(filters = {}) {
    return apiRequest(`/api/reports${toQuery(filters)}`);
  },
  nearby({ lat, lng, radius_km = 2, ...filters }) {
    return apiRequest(`/api/reports/nearby${toQuery({ lat, lng, radius_km, ...filters })}`);
  },
  mine() {
    return apiRequest("/api/reports/mine");
  },
  getById(id) {
    return apiRequest(`/api/reports/${encodeURIComponent(id)}`);
  },
  create(data) {
    return apiRequest("/api/reports", { method: "POST", body: JSON.stringify(data) });
  },
  update(id, data) {
    return apiRequest(`/api/reports/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },
  updateStatus(id, status) {
    return apiRequest(`/api/reports/${encodeURIComponent(id)}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
  },
  remove(id) {
    return apiRequest(`/api/reports/${encodeURIComponent(id)}`, { method: "DELETE" });
  },
};
