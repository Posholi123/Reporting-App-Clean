const express = require('express');
const router = express.Router();
const { db } = require('../config/firebaseAdmin');

// Submit rating
router.post('/', async (req, res) => {
  try {
    const { studentId, lecturerId, rating } = req.body;
    const docId = `${studentId}_${lecturerId}`;
    await db.collection('ratings').doc(docId).set({
      studentId,
      lecturerId,
      rating,
      updatedAt: new Date()
    }, { merge: true });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all ratings (for PL/PRL and filtered in frontend for lecturer)
router.get('/all', async (req, res) => {
  try {
    const snapshot = await db.collection('ratings').get();
    const ratings = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(ratings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get ratings for a specific student
router.get('/:studentId', async (req, res) => {
  try {
    const { studentId } = req.params;
    const snapshot = await db.collection('ratings').where('studentId', '==', studentId).get();
    const ratings = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(ratings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;