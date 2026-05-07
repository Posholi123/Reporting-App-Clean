const express = require('express');
const router = express.Router();
const { db } = require('../config/firebaseAdmin');

// Get all reports (filter by role & userId)
router.get('/', async (req, res) => {
  try {
    const { role, userId } = req.query;
    let query = db.collection('reports');
    if (role === 'lecturer') query = query.where('lecturerId', '==', userId);
    if (role === 'pl') query = query.where('reviewedByPRL', '==', true);
    const snapshot = await query.orderBy('submittedAt', 'desc').get();
    const reports = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new report
router.post('/', async (req, res) => {
  try {
    const { reportData, userId } = req.body; 
    const docRef = db.collection('reports').doc();
    await docRef.set({
      ...reportData,
      submittedAt: new Date(),
      backendProcessed: true
    });
    res.status(201).json({ success: true, id: docRef.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add/update PRL feedback
router.put('/:id/feedback', async (req, res) => {
  try {
    const { id } = req.params;
    const { prlFeedback } = req.body;
    await db.collection('reports').doc(id).update({
      prlFeedback,
      reviewedByPRL: true,
      feedbackProvidedAt: new Date()
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;