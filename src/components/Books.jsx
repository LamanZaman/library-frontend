import { useState, useEffect } from 'react';

function Books() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [isbn, setIsbn] = useState('');
  const [authorId, setAuthorId] = useState('');

  const fetchBooks = () => {
    fetch('http://localhost:8080/api/books')
      .then(res => res.json())
      .then(data => setBooks(data.content))
      .catch(err => console.error(err));
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('http://localhost:8080/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, isbn, authorId: Number(authorId) })
    })
      .then(res => res.json())
      .then(() => {
        setTitle('');
        setIsbn('');
        setAuthorId('');
        fetchBooks();
      });
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/api/books/${id}`, { method: 'DELETE' })
      .then(() => fetchBooks());
  };

  return (
    <div>
      <h2>Kitablar</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input placeholder="Başlıq" value={title} onChange={e => setTitle(e.target.value)} style={{ marginRight: '10px', padding: '8px' }} />
        <input placeholder="ISBN" value={isbn} onChange={e => setIsbn(e.target.value)} style={{ marginRight: '10px', padding: '8px' }} />
        <input placeholder="Author ID" value={authorId} onChange={e => setAuthorId(e.target.value)} style={{ marginRight: '10px', padding: '8px', width: '90px' }} />
        <button type="submit" style={{ padding: '8px 16px' }}>Əlavə et</button>
      </form>
      <ul>
        {books.map(b => (
          <li key={b.id} style={{ marginBottom: '8px' }}>
            {b.title} ({b.isbn}) — {b.authorName}
            <button onClick={() => handleDelete(b.id)} style={{ marginLeft: '10px' }}>Sil</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Books;