// Small CORS middleware so the React frontend (CLIENT_URL) can call the API with cookies
export function cors(req, res, next) {
    const allowed = process.env.CLIENT_URL;
    if (allowed && req.headers.origin === allowed) {
        res.setHeader("Access-Control-Allow-Origin", allowed);
        res.setHeader("Access-Control-Allow-Credentials", "true");
        res.setHeader("Vary", "Origin");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");
        res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    }
    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }
    next();
}
