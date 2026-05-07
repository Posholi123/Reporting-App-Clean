const express = require('express');
const router = express.Router();
const { db } = require('../config/firebaseAdmin');

// Get all users (optionally filter by role)
router.get('/', async (req, res) => {
  try {
    const { role } = req.query;
    let query = db.collection('users');
    if (role) query = query.where('role', '==', role);
    const snapshot = await query.get();
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single user by UID (includes role)
router.get('/:uid', async (req, res) => {
  try {
    const { uid } = req.params;
    const userDoc = await db.collection('users').doc(uid).get();
    if (!userDoc.exists) return res.status(404).json({ error: 'User not found' });
    res.json({ id: userDoc.id, ...userDoc.data() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;