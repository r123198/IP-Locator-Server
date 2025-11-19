const express = require('express');
const router = express.Router();

// Get all users
router.get('/', (req, res) => {
    res.json([{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]);
});

// Get a single user by ID
router.get('/:id', (req, res) => {
    const userId = req.params.id;
    res.json({ id: userId, name: `User ${userId}` });
});

module.exports = router;