import asyncHandler from "../middlewares/AsyncHandler.js";
import { Router } from "express";
import AppError from "../errors/AppError.js";
import AuthMiddleware from "../middlewares/AuthMiddleware.js";
import Course from "../models/Course.js";
import AdminMiddleware from "../middlewares/AdminMiddleware.js";

const commentsRoute = Router();

commentsRoute.get('/:courseId/materials/:materialId/comments', asyncHandler(async (req, res) => {
    const { courseId, materialId } = req.params;

    const course = await Course.findById(courseId);
    if (!course) throw new AppError("Course not found.", 404);

    const material = course.materials.id(materialId);
    if (!material) throw new AppError("Material not found.", 404);

    return res.json({
        data: [...material.comments]
    });
}));

commentsRoute.post('/:courseId/materials/:materialId/comments', AuthMiddleware, AdminMiddleware, asyncHandler(async (req, res) => {
    if (!req.body) throw new AppError("Comment data is required.", 400);

    const { courseId, materialId } = req.params;
    const { comment } = req.body;

    if (!comment) throw new AppError("Comment content is required.", 400);

    const course = await Course.findById(courseId);
    if (!course) throw new AppError("Course not found.", 404);

    const material = course.materials.id(materialId);
    if (!material) throw new AppError("Material not found.", 404);

    material.comments.push({
        user: req.user.sub,
        comment: comment
    });

    await course.save();

    const created = material.comments[material.comments.length - 1];

    return res.json({
        data: created
    });
}));

commentsRoute.delete('/:courseId/materials/:materialId/comments/:commentId', AuthMiddleware, AdminMiddleware, asyncHandler(async (req, res) => {
    const {
        courseId,
        materialId,
        commentId
    } = req.params;

    const course = await Course.findById(courseId);
    if (!course) throw new AppError("Course not found.", 404);

    const material = course.materials.id(materialId);
    if (!material) throw new AppError("Material not found.", 404);

    const comment = material.comments.id(commentId);
    if (!material) throw new AppError("Comment not found.", 404);

    comment.deleteOne();
    await course.save();

    return res.json({
        data: { deleted: true }
    });
}));

export default commentsRoute;