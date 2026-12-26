import { apiRequest } from "./client.js";

function toQuery(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") query.set(key, String(value));
  });
  const encoded = query.toString();
  return encoded ? `?${encoded}` : "";
}

function reportFormData(data) {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    if (key === "photo") {
      if (value) formData.append("photo", value);
    } else if (value !== undefined && value !== null) {
      formData.append(key, String(value));
    } else {
      formData.append(key, "");
    }
  });
  return formData;
}

export const reportApi = {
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
    const body = data.photo ? reportFormData(data) : JSON.stringify(data);
    return apiRequest("/api/reports", { method: "POST", body });
  },
  update(id, data) {
    const body = data.photo ? reportFormData(data) : JSON.stringify(data);
    return apiRequest(`/api/reports/${encodeURIComponent(id)}`, {
      method: "PUT",
      body,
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
