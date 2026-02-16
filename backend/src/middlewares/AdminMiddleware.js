import AppError from "../errors/AppError.js";

export default function AdminMiddleware(req, _res, _next) {
    if (!req.user || !req.user.sub || !req.user.role || req.user.role !== "Admin") throw new AppError("Forbidden", 403);

    return _next();
}
