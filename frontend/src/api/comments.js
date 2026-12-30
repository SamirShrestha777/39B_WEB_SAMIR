import { apiRequest } from "./client.js";

export const commentsApi = {
  listForReport(reportId) {
    return apiRequest(`/api/comments/reports/${encodeURIComponent(reportId)}`);
  },
  create(reportId, body) {
    return apiRequest(`/api/comments/reports/${encodeURIComponent(reportId)}`, {
      method: "POST",
      body: JSON.stringify({ body }),
    });
  },
  update(commentId, body) {
    return apiRequest(`/api/comments/${encodeURIComponent(commentId)}`, {
      method: "PUT",
      body: JSON.stringify({ body }),
    });
  },
  remove(commentId) {
    return apiRequest(`/api/comments/${encodeURIComponent(commentId)}`, { method: "DELETE" });
  },
};

// Validation and data helpers used by the pages.
const commentController = {
  list(reportId) { return commentsApi.listForReport(reportId); },
  create(reportId, body) { return commentsApi.create(reportId, body); },
  update(commentId, body) { return commentsApi.update(commentId, body); },
  remove(commentId) { return commentsApi.remove(commentId); },
};

export default commentController;
