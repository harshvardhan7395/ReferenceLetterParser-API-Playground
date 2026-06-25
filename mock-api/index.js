const express = require('express')
const cors = require('cors')
const parseRouter = require('./routes/parse')

const app = express()

app.use(cors({ origin: 'http://localhost:3000' }))
app.use(express.json())
app.use('/v1', parseRouter)

const PORT = 3001
app.listen(PORT, () => {
  console.log(`ZeugnisParser mock API running on http://localhost:${PORT}`)
})
