import { commentsApi } from "../api/comments.js";

const commentController = {
  list(reportId) { return commentsApi.listForReport(reportId); },
  create(reportId, body) { return commentsApi.create(reportId, body); },
  update(commentId, body) { return commentsApi.update(commentId, body); },
  remove(commentId) { return commentsApi.remove(commentId); },
};

export default commentController;
