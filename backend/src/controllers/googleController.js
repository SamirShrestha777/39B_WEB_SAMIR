import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import bcrypt from "bcryptjs";
import { OAuth2Client } from "google-auth-library";
import { AppError } from "../utils/AppError.js";
import { signToken, COOKIE_NAME, cookieOptions } from "../utils/token.js";
import { createUser, findByEmail, findById } from "../models/userModel.js";
import { UPLOAD_ROOT } from "../config/paths.js";
import { storeImage } from "../utils/storage.js";

const client = new OAuth2Client();

// Copy the Google photo into avatar storage. Login still works if this fails.
async function savePhoto(url) {
    try {
        const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
        if (!response.ok || response.headers.get("content-type") !== "image/jpeg") return null;
        const name = `avatars/${crypto.randomUUID()}.jpg`;
        await fs.mkdir(path.join(UPLOAD_ROOT, "avatars"), { recursive: true });
        await fs.writeFile(path.join(UPLOAD_ROOT, name), Buffer.from(await response.arrayBuffer()));
        return await storeImage(path.join(UPLOAD_ROOT, name), name);
    } catch {
        return null;
    }
}

export async function googleLogin(req, res) {
    const audience = process.env.GOOGLE_CLIENT_ID;
    if (!audience) throw new AppError("Google login is not configured", 500);

    let profile;
    try {
        const ticket = await client.verifyIdToken({ idToken: req.body?.credential, audience });
        profile = ticket.getPayload();
    } catch {
        throw new AppError("Google sign-in failed. Please try again.", 401);
    }
    if (!profile.email_verified) throw new AppError("Your Google email is not verified", 401);

    const email = profile.email.toLowerCase();
    let user = await findByEmail(email);
    const isNew = !user;
    if (isNew) {
        // Random password: the person can set a real one with "Forgot password".
        const passwordHash = await bcrypt.hash(crypto.randomBytes(32).toString("hex"), 10);
        const name = (profile.name || email.split("@")[0]).slice(0, 100);
        const avatar = profile.picture ? await savePhoto(profile.picture) : null;
        user = await createUser(name, email, passwordHash, null, avatar);
    }

    res.cookie(COOKIE_NAME, signToken(user.user_id), cookieOptions);
    res.json({ message: "Logged in successfully", user: await findById(user.user_id), is_new: isNew });
}
