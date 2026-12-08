import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createReportsTable } from "../models/reportModel.js";

export async function initDb() {
    await ensureDatabase();
    await testConnection();
    // users first, reports has a foreign key to users
    await createUsersTable();
    await createReportsTable();
}
