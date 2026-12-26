import { reportApi } from "../api/reports.js";
import { cleanReportPayload } from "../utils/reportHelpers.js";

const reportController = {
  list(filters = {}) {
    return reportApi.list(filters);
  },
  nearby(params) {
    return reportApi.nearby(params);
  },
  mine() {
    return reportApi.mine();
  },
  get(id) {
    return reportApi.getById(id);
  },
  create(values) {
    return reportApi.create({ ...cleanReportPayload(values), photo: values.photo || null });
  },
  update(id, values) {
    return reportApi.update(id, { ...cleanReportPayload(values), photo: values.photo || null });
  },
  updateStatus(id, status) {
    return reportApi.updateStatus(id, status);
  },
  remove(id) {
    return reportApi.remove(id);
  },
};

export default reportController;
