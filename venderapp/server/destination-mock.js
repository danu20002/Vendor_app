import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

// simple mock for destination endpoint
app.get('/api/ping', (req, res) => {
  res.json({ ok: true, message: 'pong from local destination mock' })
})

app.post('/api/echo', (req, res) => {
  res.json({ ok: true, body: req.body })
})

const port = process.env.PORT || 4000
app.listen(port, () => console.log(`Destination mock listening on http://localhost:${port}`))
