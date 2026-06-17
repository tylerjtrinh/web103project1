require('dotenv').config()
const express = require('express')
const app = express()
const PORT = 3000
const path = require('path')
const pool = require('./config/database')

const clientPath = path.join(__dirname, '..', 'client', 'src')

const booksRouter = require('./routes/books')

app.use(express.static(clientPath))

app.get('/', (req, res) => {
  res.sendFile(path.join(clientPath, 'public', 'index.html'))
})

app.use('/api/books', booksRouter)

app.get('/books/:id', (req, res) => {
  res.sendFile(path.join(clientPath, 'public', 'book.html'))
})

app.use((req, res) => {
  res.status(404).sendFile(path.join(clientPath, 'public', '404.html'))
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})