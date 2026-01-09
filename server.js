const express = require('express');
const dbConnection = require('./config/dbConnection');
const cookieParser = require('cookie-parser');
const { Authprotect } = require('./middlewares/authMiddleware');
const userRouter = require('./routes/userRoutes');
const authRouter = require('./routes/authRoutes');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 3000;

// Routers
app.use('/api/auth', authRouter);
app.use('/api/', Authprotect, userRouter);

// Immediately Invoked Async Function to connect DB and start server
(async () => {
  await dbConnection();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
})();
