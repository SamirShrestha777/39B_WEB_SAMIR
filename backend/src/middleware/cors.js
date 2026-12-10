// Credentialed CORS for the Vite frontend and the backend JWT cookie.
// Set CLIENT_URL in backend/.env (for example http://localhost:5173).
export function cors(req, res, next) {
    const allowedOrigins = (process.env.CLIENT_URL || "")
        .split(",")
        .map((origin) => origin.trim().replace(/\/$/, ""))
        .filter(Boolean);
    const requestOrigin = req.headers.origin;

    res.setHeader("Vary", "Origin");

    if (requestOrigin && allowedOrigins.includes(requestOrigin.replace(/\/$/, ""))) {
        res.setHeader("Access-Control-Allow-Origin", requestOrigin);
        res.setHeader("Access-Control-Allow-Credentials", "true");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");
        res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
        res.setHeader("Access-Control-Max-Age", "86400");
    } else if (requestOrigin) {
        return res.status(403).json({ message: "This frontend origin is not allowed by the API." });
    }

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
}
