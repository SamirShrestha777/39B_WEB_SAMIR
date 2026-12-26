import { announcementsApi } from "../api/announcements.js";

const announcementController = {
  list() { return announcementsApi.list(); },
  listForAdmin() { return announcementsApi.listForAdmin(); },
  create(values) { return announcementsApi.create(values); },
  update(id, values) { return announcementsApi.update(id, values); },
  remove(id) { return announcementsApi.remove(id); },
};

export default announcementController;
