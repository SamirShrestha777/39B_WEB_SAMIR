import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createReportsTable } from "../models/reportModel.js";
import { createCommentsTable } from "../models/commentModel.js";
import { createAnnouncementsTable } from "../models/announcementModel.js";
import { createPasswordResetsTable } from "../models/passwordResetModel.js";

export async function initDb() {
    await ensureDatabase();
    await testConnection();
    // users first, reports has a foreign key to users
    await createUsersTable();
    await createReportsTable();
    await createCommentsTable();
    await createAnnouncementsTable();
    await createPasswordResetsTable();
}
