const express = require('express');
const router = express.Router();
const { db } = require('../config/firebaseAdmin');

// Mark attendance
router.post('/', async (req, res) => {
  try {
    const { studentId, classId, markedAt } = req.body;
    const docId = `${studentId}_${classId}`;
    await db.collection('attendance').doc(docId).set({
      studentId,
      classId,
      markedAt: new Date(markedAt)
    }, { merge: true });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Count attendance for a class
router.get('/count', async (req, res) => {
  try {
    const { classId } = req.query;
    const snapshot = await db.collection('attendance').where('classId', '==', classId).get();
    res.json({ count: snapshot.size });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get students who marked attendance for a specific class
router.get('/by-class', async (req, res) => {
  try {
    const { classId } = req.query;
    if (!classId) {
      return res.status(400).json({ error: 'classId required' });
    }
    const snapshot = await db.collection('attendance').where('classId', '==', classId).get();
    const attendanceRecords = snapshot.docs.map(doc => doc.data());
    const studentIds = [...new Set(attendanceRecords.map(record => record.studentId))];
    const students = [];
    for (const studentId of studentIds) {
      const userDoc = await db.collection('users').doc(studentId).get();
      if (userDoc.exists) {
        students.push({ id: studentId, ...userDoc.data() });
      }
    }
    res.json(students);
  } catch (err) {
    console.error('Error fetching attendance by class:', err);
    res.status(500).json({ error: err.message });
  }
});

// Get attendance records for a specific student
router.get('/:studentId', async (req, res) => {
  try {
    const { studentId } = req.params;
    const snapshot = await db.collection('attendance').where('studentId', '==', studentId).get();
    const attendance = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;