const express = require('express');
const router = express.Router();
const { db } = require('../config/firebaseAdmin');

// Get all classes (optionally by lecturerId)
router.get('/', async (req, res) => {
  try {
    const { lecturerId } = req.query;
    let query = db.collection('classes');
    if (lecturerId) query = query.where('lecturerId', '==', lecturerId);
    const snapshot = await query.orderBy('date', 'desc').get();
    const classes = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(classes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new class
router.post('/', async (req, res) => {
  try {
    const classData = req.body;
    const docRef = db.collection('classes').doc();
    await docRef.set({ ...classData, createdAt: new Date() });
    res.status(201).json({ success: true, id: docRef.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single class by ID
router.get('/:classId', async (req, res) => {
  try {
    const { classId } = req.params;
    const doc = await db.collection('classes').doc(classId).get();
    if (!doc.exists) {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.json({ id: doc.id, ...doc.data() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;