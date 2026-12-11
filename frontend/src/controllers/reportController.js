import { reportService } from "../services/reportService.js";
import { cleanReportPayload } from "../models/reportModel.js";

const reportController = {
  list(filters = {}) {
    return reportService.list(filters);
  },
  nearby(params) {
    return reportService.nearby(params);
  },
  mine() {
    return reportService.mine();
  },
  get(id) {
    return reportService.getById(id);
  },
  create(values) {
    return reportService.create(cleanReportPayload(values));
  },
  update(id, values) {
    return reportService.update(id, cleanReportPayload(values));
  },
  updateStatus(id, status) {
    return reportService.updateStatus(id, status);
  },
  remove(id) {
    return reportService.remove(id);
  },
};

export default reportController;
