const express = require('express')
const app = express()
const PORT = 3000
const books = require('./data')

app.use(express.static('public'))

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html')
})

app.get('/api/books', (req, res) => {
  res.json(books)
})

app.get('/books/:id', (req, res) => {
  res.sendFile(__dirname + '/public/book.html')
})

app.get('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === req.params.id)
  if (!book) {
    return res.status(404).json({ error: 'Book not found' })
  }
  res.json(book)
})

app.use((req, res) => {
  res.status(404).sendFile(__dirname + '/public/404.html')
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})