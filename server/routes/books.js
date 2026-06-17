const express = require('express')
const router = express.Router()
const pool = require('../config/database')

router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM books')
  res.json(result.rows)
})

router.get('/:id', async (req, res) => {
  const result = await pool.query('SELECT * FROM books WHERE id = $1', [req.params.id])
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Book not found' })
  }
  res.json(result.rows[0])
})

module.exports = router