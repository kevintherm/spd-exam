import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'path';
import fs from 'fs/promises';

const SALT_ROUNDS = 10;

export async function hashPassword(plainPassword) {
  return bcrypt.hash(plainPassword, SALT_ROUNDS);
}

export async function comparePassword(plainPassword, hashedPassword) {
  return bcrypt.compare(plainPassword, hashedPassword);
}

export function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });
}

export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

export function generateRandomFilename(originalName) {
  const ext = path.extname(originalName);
  const random = crypto.randomBytes(16).toString('hex');
  return `${random}${ext}`;
}

export function randomString(length = 10) {
  return crypto.randomBytes(16).toString('hex').slice(0, length);
}

export async function deleteImageIfExists(filePath) {
  try {
    const ext = path.extname(filePath).toLowerCase();
    if (!['.jpg', '.jpeg', '.png'].includes(ext)) {
      return;
    }

    await fs.access(filePath);

    await fs.unlink(filePath);
  } catch (err) {
    if (err.code === 'ENOENT') { /* empty */ }
    else {
      console.error('Error deleting file:', err);
    }
  }
}