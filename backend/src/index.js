require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { db } = require('./config/firebaseAdmin');
const app = express();

app.use(cors());
app.use(express.json());

//Legacy endpoints kept for frontend compatibility
app.get('/api/attendance-count', async (req, res) => {
  try {
    const { classId } = req.query;
    const snapshot = await db.collection('attendance').where('classId', '==', classId).get();
    res.json({ count: snapshot.size });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mount all modular routers
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/assignments', require('./routes/assignmentRoutes'));   // new
app.use('/api/classes', require('./routes/classRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
app.use('/api/ratings', require('./routes/ratingRoutes'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Backend is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});