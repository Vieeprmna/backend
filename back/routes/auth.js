// backend/routes/auth.js
const express = require('express')
const router = express.Router()
const db = require('../db')
const bcrypt = require('bcryptjs')

// REGISTER
router.post('/register', async (req, res) => {
  const { email, password } = req.body
  try {
    const hashed = await bcrypt.hash(password, 10)
    await db.query('INSERT INTO users (email, password) VALUES (?, ?)', [email, hashed])
    res.status(201).json({ message: 'User berhasil dibuat' })
  } catch (err) {
    res.status(500).json({ error: 'Gagal register', detail: err.message })
  }
})

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email])
    if (rows.length === 0) return res.status(401).json({ error: 'Email tidak ditemukan' })

    const valid = await bcrypt.compare(password, rows[0].password)
    if (!valid) return res.status(401).json({ error: 'Password salah' })

    res.json({ message: 'Login sukses' })
  } catch (err) {
    res.status(500).json({ error: 'Gagal login', detail: err.message })
  }
})

module.exports = router
