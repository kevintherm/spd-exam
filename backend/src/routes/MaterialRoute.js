import asyncHandler from "../middlewares/AsyncHandler.js";
import { Router } from "express";
import AppError from "../errors/AppError.js";
import AuthMiddleware from "../middlewares/AuthMiddleware.js";
import Course from "../models/Course.js";
import AdminMiddleware from "../middlewares/AdminMiddleware.js";

const materialsRoute = Router();

materialsRoute.get('/:courseId/materials', asyncHandler(async (req, res) => {
    const { courseId } = req.params;

    const {
        search,
        sortBy,
        sortOrder,
    } = req.query || {};

    const course = await Course.findById(courseId);
    if (!course) throw new AppError("Course not found.", 404);

    let materials = [...course.materials];

    if (search) {
        const searchRegex = new RegExp(search, "i");
        materials = materials.filter((material) =>
            searchRegex.test(material.title) ||
            searchRegex.test(material.description || "") ||
            searchRegex.test(material.url)
        );
    }

    const allowedSortFields = new Set(["title", "description", "url"]);
    const sortField = allowedSortFields.has(sortBy) ? sortBy : "title";
    const sortDirection = (sortOrder || "asc").toLowerCase() === "desc" ? -1 : 1;

    materials.sort((a, b) => {
        const left = (a[sortField] || "").toString().toLowerCase();
        const right = (b[sortField] || "").toString().toLowerCase();
        if (left < right) return -1 * sortDirection;
        if (left > right) return 1 * sortDirection;
        return 0;
    });

    return res.json({
        data: materials
    });
}));

materialsRoute.get('/:courseId/materials/:materialId', asyncHandler(async (req, res) => {
    const { courseId, materialId } = req.params;

    const course = await Course.findById(courseId);
    if (!course) throw new AppError("Course not found.", 404);

    const material = course.materials.id(materialId);
    if (!material) throw new AppError("Material not found.", 404);

    return res.json({
        data: material
    });
}));

materialsRoute.post('/:courseId/materials', AuthMiddleware, AdminMiddleware, asyncHandler(async (req, res) => {
    if (!req.body) throw new AppError("Material data is required.", 400);

    const { courseId } = req.params;
    const {
        title,
        description,
        url,
    } = req.body;

    if (!title || !url) throw new AppError("Title and url are required.", 400);

    const course = await Course.findById(courseId);
    if (!course) throw new AppError("Course not found.", 404);

    course.materials.push({
        title,
        description,
        url,
    });

    await course.save();

    const created = course.materials[course.materials.length - 1];

    return res.json({
        data: created
    });
}));

materialsRoute.put('/:courseId/materials/:materialId', AuthMiddleware, AdminMiddleware, asyncHandler(async (req, res) => {
    const { courseId, materialId } = req.params;

    const course = await Course.findById(courseId);
    if (!course) throw new AppError("Course not found.", 404);

    const material = course.materials.id(materialId);
    if (!material) throw new AppError("Material not found.", 404);

    const {
        title,
        description,
        url,
    } = req.body || {};

    if (title) material.title = title;
    if (description) material.description = description;
    if (url) material.url = url;

    await course.save();

    return res.json({
        data: material
    });
}));

materialsRoute.delete('/:courseId/materials/:materialId', AuthMiddleware, AdminMiddleware, asyncHandler(async (req, res) => {
    const { courseId, materialId } = req.params;

    const course = await Course.findById(courseId);
    if (!course) throw new AppError("Course not found.", 404);

    const material = course.materials.id(materialId);
    if (!material) throw new AppError("Material not found.", 404);

    material.deleteOne();
    await course.save();

    return res.json({
        data: { deleted: true }
    });
}));

export default materialsRoute;