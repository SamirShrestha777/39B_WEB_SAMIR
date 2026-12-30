import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { sendResetEmail } from "../utils/mailer.js";
import { findByEmail } from "../models/userModel.js";
import { saveResetToken, resetPasswordWithToken } from "../models/passwordResetModel.js";

const hashToken = (token) => crypto.createHash("sha256").update(token).digest("hex");

export async function forgotPassword(req, res) {
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    if (!email) throw new AppError("Email is required", 400);

    const user = await findByEmail(email);
    if (user) {
        const token = crypto.randomBytes(32).toString("hex");
        if (await saveResetToken(user.user_id, hashToken(token))) {
            // Log failures only, so the reply never reveals whether an account exists.
            await sendResetEmail(user.email, token).catch((error) =>
                console.error("Reset email failed:", error.message));
        }
    }
    res.json({ message: "If that email is registered, a reset link has been sent." });
}

export async function resetPassword(req, res) {
    const { token, password } = req.body ?? {};
    if (typeof token !== "string" || !token) throw new AppError("Reset link is invalid", 400);
    if (typeof password !== "string" || password.length < 8 || password.length > 72) {
        throw new AppError("Password must be 8 to 72 characters", 400);
    }
    const passwordHash = await bcrypt.hash(password, 10);
    if (!(await resetPasswordWithToken(hashToken(token), passwordHash))) {
        throw new AppError("This reset link is invalid or has expired", 400);
    }
    res.json({ message: "Password updated. You can now log in." });
}
