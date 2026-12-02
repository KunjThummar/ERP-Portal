require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const app = express();
const { connectToDatabase } = require('./connectToDatabase')
const { createAdminIfNotExists } = require('./utils/seedAdmin')
const authRoute = require('./routes/authRoute')
const employeeRoute = require('./routes/employeeRoute')
const adminRoute = require('./routes/adminRoute')
const attendanceRoutes = require('./routes/attendanceRoute');
const departmentRoute = require('./routes/departmentRoute');
const dashboardRoute = require('./routes/dashboardRoute');
const cors = require('cors')


const allowedOrigins = [
    'https://summer-internship-2nd-year-frontend.onrender.com',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:3000',
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(express.json());
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));
app.use(express.urlencoded({ extended: true }));

app.use(
    '/api/auth',
    authRoute
)

app.use(
    '/api/admin',
    adminRoute
)

app.use(
    '/api/employee',
    employeeRoute
)

app.use(
    '/api/attendance',
    attendanceRoutes
)

app.use(
    '/api/department',
    departmentRoute
)

app.use(
    '/api/dashboard',
    dashboardRoute
)

// Serve built frontend in single-service production deployments
const frontendDistPath = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(frontendDistPath)) {
    app.use(express.static(frontendDistPath));
    app.get('/{*splat}', (req, res, next) => {
        if (req.path.startsWith('/api')) {
            return next();
        }
        return res.sendFile(path.join(frontendDistPath, 'index.html'));
    });
}

const PORT = process.env.PORT || 8000;
connectToDatabase().then(async () => {
    await createAdminIfNotExists(
        process.env.ADMIN_EMAIL,
        process.env.ADMIN_PASSWORD,
        process.env.ADMIN_NAME
    );
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});
