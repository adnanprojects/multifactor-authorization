import express, { json, urlencoded } from 'express';
import session from 'express-session';
import cors from 'cors';
import passport from 'passport';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Middleware
app.use(json({limit: "100mb"}));
app.use(urlencoded({limit: "100mb", extended: true}));

// Routes

// Listen
const PORT = process.env.PORT || 7002;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});