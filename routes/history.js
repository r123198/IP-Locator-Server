const express = require('express');
const { query, queryOne } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all search history for logged-in user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const history = await query(
      `SELECT * FROM search_history 
       WHERE user_id = ? 
       ORDER BY searched_at DESC`,
      [req.user.id]
    );

    res.json(history);
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// Save search to history
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { ip_address, country, region, city, loc, org, timezone } = req.body;

    if (!ip_address) {
      return res.status(400).json({ error: 'IP address is required' });
    }

    const result = await query(
      `INSERT INTO search_history (user_id, ip_address, country, region, city, loc, org, timezone)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, ip_address, country, region, city, loc, org, timezone]
    );

    const newHistory = await queryOne(
      'SELECT * FROM search_history WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json(newHistory);
  } catch (error) {
    console.error('Error saving history:', error);
    res.status(500).json({ error: 'Failed to save history' });
  }
});

// Delete multiple history items
router.post('/delete-multiple', authenticateToken, async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: 'Valid array of IDs is required' });
    }

    const placeholders = ids.map(() => '?').join(',');
    const result = await query(
      `DELETE FROM search_history 
       WHERE id IN (${placeholders}) AND user_id = ?`,
      [...ids, req.user.id]
    );

    res.json({ 
      message: 'History items deleted successfully',
      deleted: result.affectedRows
    });
  } catch (error) {
    console.error('Error deleting history:', error);
    res.status(500).json({ error: 'Failed to delete history' });
  }
});

// Delete single history item
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await query(
      `DELETE FROM search_history 
       WHERE id = ? AND user_id = ?`,
      [req.params.id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'History item not found' });
    }

    res.json({ message: 'History item deleted successfully' });
  } catch (error) {
    console.error('Error deleting history:', error);
    res.status(500).json({ error: 'Failed to delete history' });
  }
});

module.exports = router;
