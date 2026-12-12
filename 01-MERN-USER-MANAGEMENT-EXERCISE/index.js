
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const userRoute = require('./routes/userRoute');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();

app.use(express.json());

connectDB();

app.get('/health', (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Server is running"
    });
});

app.use('/api/users', userRoute);

app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.statusCode = 404;
    next(error);
});

app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
