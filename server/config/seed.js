require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') })
const pool = require('./database')

const seed = async () => {
  await pool.query(`
    DROP TABLE IF EXISTS books;

    CREATE TABLE books (
      id VARCHAR(100) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      author VARCHAR(255) NOT NULL,
      genre VARCHAR(100),
      year INTEGER,
      description TEXT,
      vibe VARCHAR(255),
      image TEXT
    );

    INSERT INTO books (id, title, author, genre, year, description, vibe, image) VALUES
    ('dune', 'Dune', 'Frank Herbert', 'Sci-Fi', 1965, 'A desert planet, a chosen one, and an empire built on spice. Dense, slow, and completely absorbing.', 'Epic & overwhelming', 'https://covers.openlibrary.org/b/id/15092781-L.jpg'),
    ('piranesi', 'Piranesi', 'Susanna Clarke', 'Fantasy', 2020, 'A man lives alone in a house with infinite halls and tidal statues. Quietly one of the strangest books ever written.', 'Dreamlike & eerie', 'https://covers.openlibrary.org/b/id/15155469-L.jpg'),
    ('the-three-body-problem', 'The Three-Body Problem', 'Liu Cixin', 'Sci-Fi', 2008, 'A secret military project during the Cultural Revolution makes first contact with an alien civilization on the brink of collapse. Hard sci-fi that thinks big.', 'Mind-bending & vast', 'https://covers.openlibrary.org/b/id/9157544-L.jpg'),
    ('the-name-of-the-wind', 'The Name of the Wind', 'Patrick Rothfuss', 'Fantasy', 2007, 'A legendary wizard recounts his own life story — from orphaned street kid to university prodigy. Beautifully written and impossible to put down.', 'Cozy & engrossing', 'https://covers.openlibrary.org/b/id/12391248-L.jpg'),
    ('kafka-on-the-shore', 'Kafka on the Shore', 'Haruki Murakami', 'Magical Realism', 2002, 'A runaway teenager and an old man who talks to cats. Fish fall from the sky. It makes its own kind of sense.', 'Surreal & melancholy', 'https://covers.openlibrary.org/b/id/11522102-L.jpg'),
    ('convenience-store-woman', 'Convenience Store Woman', 'Sayaka Murata', 'Literary Fiction', 2016, 'A woman finds perfect peace working a convenience store job. Society disagrees. Short, sharp, and funny.', 'Deadpan & odd', 'https://covers.openlibrary.org/b/id/9257318-L.jpg');
  `)

  console.log('Database seeded!')
  await pool.end()
}

seed().catch(err => {
  console.error('Error seeding database:', err)
  pool.end()
})