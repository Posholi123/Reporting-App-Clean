const express = require('express');
const router = express.Router();
const { db } = require('../config/firebaseAdmin');

// Get all courses
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('courses').get();
    const courses = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a course
router.post('/', async (req, res) => {
  try {
    const courseData = req.body;
    const docRef = db.collection('courses').doc();
    await docRef.set({ ...courseData, createdAt: new Date() });
    res.status(201).json({ success: true, id: docRef.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;