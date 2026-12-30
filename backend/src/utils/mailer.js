import nodemailer from "nodemailer";

export async function sendResetEmail(to, token) {
    const { EMAIL_USER, EMAIL_PASS, SMTP_HOST, SMTP_PORT } = process.env;
    // CLIENT_URL may list several origins; the first one is used in emails.
    const clientUrl = (process.env.CLIENT_URL || "http://localhost:5173").split(",")[0].trim().replace(/\/$/, "");
    const transporter = nodemailer.createTransport(
        SMTP_HOST
            ? { host: SMTP_HOST, port: Number(SMTP_PORT || 587) }
            : { service: "gmail", auth: { user: EMAIL_USER, pass: EMAIL_PASS } },
    );

    await transporter.sendMail({
        from: `"Hamro Sahar" <${EMAIL_USER}>`,
        to,
        subject: "Reset your Hamro Sahar password",
        text: `Open this link to choose a new password (valid for 15 minutes):\n\n${clientUrl}/reset-password?token=${token}\n\nIf you did not ask for this, ignore this email.`,
    });
}
