import AppError from "../errors/AppError.js";
import { verifyToken } from "../utils.js";

export default function AuthMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer "))
        throw new AppError("Unauthenticated.", 401);

    const token = authHeader.split(" ")[1];

    try {
        req.user = verifyToken(token);
        next();
    } catch {
        throw new AppError("Invalid token.", 401);
    }
}

export function AuthMiddlewareSilent(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        req.user = null;
        next();
        return;
    }

    const token = authHeader.split(" ")[1];

    try {
        req.user = verifyToken(token);
        next();
    } catch {
        req.user = null;
        next();
    }
}
