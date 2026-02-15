import asyncHandler from "../middlewares/AsyncHandler.js";
import { Router } from "express";
import AppError from "../errors/AppError.js";
import AuthMiddleware from "../middlewares/AuthMiddleware.js";
import Course from "../models/Course.js";
import AdminMiddleware from "../middlewares/AdminMiddleware.js";
import materialsRoute from "./MaterialRoute.js";
import commentsRoute from "./CommentRoute.js";

const coursesRoute = Router();

coursesRoute.get('/', asyncHandler(async (req, res) => {
    const {
        status,
        owner,
        student,
        search,
        sortBy,
        sortOrder,
    } = req.query || {};

    const filter = {};
    if (status) filter.status = status;
    if (owner) filter.owner = owner;
    if (student) filter.students = student;
    if (search) {
        filter.$or = [
            {
                name: {
                    $regex: search,
                    $options: "i"
                }
            },
            {
                description: {
                    $regex: search,
                    $options: "i"
                }
            },
        ];
    }

    const sortField = sortBy || "createdAt";
    const sortDirection = (sortOrder || "desc").toLowerCase() === "asc" ? 1 : -1;

    const courses = await Course.find(filter)
        .sort({ [sortField]: sortDirection })
        .populate("owner", "name email role")
        .populate("students", "name email role");
    return res.json({
        data: courses
    });
}));

coursesRoute.get('/:courseId', asyncHandler(async (req, res) => {
    const { courseId } = req.params;

    const course = await Course.findById(courseId)
        .populate("owner", "name email role")
        .populate("students", "name email role");

    if (!course) throw new AppError("Course not found.", 404);

    return res.json({
        data: course
    });
}));

coursesRoute.post('/', AuthMiddleware, AdminMiddleware, asyncHandler(async (req, res) => {
    if (!req.body) throw new AppError("Course data is required.", 400);

    const {
        title,
        description,
        status,
        materials,
        assignments,
        students,
    } = req.body;

    if (!title) throw new AppError("Course title is required.", 400);

    const course = await Course.create({
        owner: req.user.sub,
        title,
        description,
        status,
        materials,
        assignments,
        students,
    });

    const populated = await Course.findById(course._id)
        .populate("owner", "name email role")
        .populate("students", "name email role");

    return res.json({
        data: populated
    });
}));

coursesRoute.put('/:courseId', AuthMiddleware, AdminMiddleware, asyncHandler(async (req, res) => {
    const { courseId } = req.params;

    const course = await Course.findById(courseId);
    if (!course) throw new AppError("Course not found.", 404);

    const {
        title,
        description,
        status,
        materials,
        assignments,
        students,
    } = req.body || {};

    if (status && !['Active', 'Inactive'].includes(status)) throw new AppError("Invalid status.", 400);

    if (title) course.title = title;
    if (description) course.description = description;
    if (status) course.status = status;
    if (materials) course.materials = materials;
    if (assignments) course.assignments = assignments;
    if (students) course.students = students;
    
    await course.save();

    const populated = await Course.findById(course._id)
        .populate("owner", "name email role")
        .populate("students", "name email role");

    return res.json({
        data: populated
    });
}));

coursesRoute.delete('/:courseId', AuthMiddleware, AdminMiddleware, asyncHandler(async (req, res) => {
    const { courseId } = req.params;

    const course = await Course.findById(courseId);
    if (!course) throw new AppError("Course not found.", 404);

    await Course.deleteOne({ _id: courseId });

    return res.json({
        data: { deleted: true }
    });
}));

coursesRoute.use(materialsRoute);
coursesRoute.use(commentsRoute);

export default coursesRoute;