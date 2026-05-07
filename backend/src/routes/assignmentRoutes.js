const express = require('express');
const router = express.Router();
const { db } = require('../config/firebaseAdmin');

// GET all assignments (optionally by lecturerId)
router.get('/', async (req, res) => {
  try {
    const { lecturerId } = req.query;
    let query = db.collection('assignments');
    if (lecturerId) query = query.where('lecturerId', '==', lecturerId);
    const snapshot = await query.get();
    const assignments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create an assignment
router.post('/', async (req, res) => {
  try {
    const { lecturerId, courseId } = req.body;
    const docRef = db.collection('assignments').doc();
    await docRef.set({ lecturerId, courseId, assignedAt: new Date() });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE an assignment by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection('assignments').doc(id).delete();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;