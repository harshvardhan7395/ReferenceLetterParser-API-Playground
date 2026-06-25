const express = require('express')
const router = express.Router()
const baseResponse = require('../data/zeugnis-response')

router.post('/parse', async (req, res) => {
  const { text, language = 'de' } = req.body

  if (!text) {
    return res.status(400).json({ error: 'text is required' })
  }

  if (Math.random() < 0.05) {
    return res.status(429).json({ error: 'rate_limit_exceeded' })
  }

  await new Promise(r => setTimeout(r, 800 + Math.random() * 1200))

  res.json({ ...baseResponse, raw_text: text, language })
})

module.exports = router
