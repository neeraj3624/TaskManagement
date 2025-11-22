require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// routes
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect DB
connectDB(process.env.MONGO_URI ||"mongodb+srv://neeraj362004_db_user:neeraj123@cluster0.oapzzim.mongodb.net/TaskManagement"
);


// api routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// default route
app.get('/', (req, res) => res.send('Task Manager API is running'));

// error handler (simple)
app.use((err, req, res, next) => {
  console.error('Unhandled error', err);
  res.status(500).json({ message: 'Server error' });
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
