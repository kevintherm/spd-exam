import asyncHandler from "../middlewares/AsyncHandler.js";
import User from "../models/User.js";
import { Router } from "express";
import AppError from "../errors/AppError.js";
import {
    hashPassword, comparePassword, signToken
} from '../utils.js';
import AuthMiddleware from "../middlewares/AuthMiddleware.js";

const usersRoute = Router();

usersRoute.get('/', AuthMiddleware, asyncHandler(async (req, res) => {
    const user = await User.findOne({ _id: req.user.sub });
    return res.json({ data: user });
}));

usersRoute.post('/create-admin', asyncHandler(async (req, res) => {
    if (!req.body)
        throw new AppError("Email and password are required.", 400);

    const {
        name, email, password
    } = req.body;

    if (!email || !password)
        throw new AppError("Email and password are required.", 400);

    const exists = await User.findOne({ email });
    if (exists) throw new AppError("User already exists.", 400);

    const hashed = await hashPassword(password);
    const user = await User.create({
        name,
        email,
        password: hashed,
        role: 'Admin'
    });

    return res.json({ data: user });
}));

usersRoute.post('/', asyncHandler(async (req, res) => {
    if (!req.body)
        throw new AppError("Email and password are required.", 400);

    const {
        name, email, password
    } = req.body;

    if (!email || !password)
        throw new AppError("Email and password are required.", 400);

    const exists = await User.findOne({ email });
    if (exists) throw new AppError("User already exists.", 400);

    const hashed = await hashPassword(password);
    const user = await User.create({
        name,
        email,
        password: hashed,
        role: 'Student'
    });

    return res.json({ data: user });
}));

usersRoute.post('/authenticate', asyncHandler(async (req, res) => {
    if (!req.body)
        throw new AppError("Email and password are required.", 400);

    const {
        email, password
    } = req.body;

    if (!email || !password)
        throw new AppError("Email and password are required.", 400);

    const user = await User.findOne({ email }).select('+password');

    if (!user) throw new AppError("Failed to authenticate. Please check your credentials.", 401);

    if (!await comparePassword(password, user.password))
        throw new AppError("Failed to authenticate. Please check your credentials.", 401);

    const token = signToken({
        sub: user._id,
        email: user.email,
        name: user.name,
        role: user.role
    });

    return res.json({
        data: {
            token,
            user
        }
    });
}));

export default usersRoute;