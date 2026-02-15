import express from 'express';
import fileUpload from 'express-fileupload';
import morgan from 'morgan';
import cors from 'cors';
import { configDotenv } from 'dotenv';
import connectDB from './src/database.js';
import path from 'path';
import errorHandler from './src/middlewares/ErrorHandler.js';
import { fileURLToPath } from 'url';
import usersRoute from './src/routes/UserRoute.js';
import coursesRoute from './src/routes/CourseRoute.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

configDotenv({ quiet: true });

const app = express();

app.use((req, _, next) => {
  console.log('Origin: ' + req.headers.origin);
  next();
});

app.use(morgan("dev"));
app.use(express.json());
app.use(fileUpload({}));

app.use(cors({
  origin: process.env.CORS_WEB_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));

app.use('/api/users/', usersRoute);
app.use('/api/courses/', coursesRoute);

app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/', (req, res) => res.send('API Ready'));

app.use(errorHandler);

await connectDB();

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
