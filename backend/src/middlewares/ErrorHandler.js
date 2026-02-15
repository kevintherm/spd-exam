export default function errorHandler(err, req, res, _next) {
    const status = err.statusCode || 500;

    res.status(status).json({
        message: process.env.ENV === 'local' ? err.message : "Internal Server Error",
        status,
        errors: err.data,
        trace: process.env.ENV === 'local' ? err.stack : null
    });
}