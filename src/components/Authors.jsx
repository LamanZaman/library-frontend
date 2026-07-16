import { useState, useEffect } from 'react';

function Authors() {
  const [authors, setAuthors] = useState([]);
  const [fullName, setFullName] = useState('');
  const [nationality, setNationality] = useState('');

  const fetchAuthors = () => {
    fetch('http://localhost:8080/api/authors')
      .then(res => res.json())
      .then(data => setAuthors(data.content))
      .catch(err => console.error(err));
  };

  useEffect(() => { fetchAuthors(); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('http://localhost:8080/api/authors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, nationality })
    })
      .then(res => res.json())
      .then(() => {
        setFullName('');
        setNationality('');
        fetchAuthors();
      });
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/api/authors/${id}`, { method: 'DELETE' })
      .then(() => fetchAuthors());
  };

  return (
    <div>
      <h2>Müəlliflər</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input placeholder="Ad Soyad" value={fullName} onChange={e => setFullName(e.target.value)} style={{ marginRight: '10px', padding: '8px' }} />
        <input placeholder="Millilik" value={nationality} onChange={e => setNationality(e.target.value)} style={{ marginRight: '10px', padding: '8px' }} />
        <button type="submit" style={{ padding: '8px 16px' }}>Əlavə et</button>
      </form>
      <ul>
        {authors.map(a => (
          <li key={a.id} style={{ marginBottom: '8px' }}>
            {a.fullName} — {a.nationality}
            <button onClick={() => handleDelete(a.id)} style={{ marginLeft: '10px' }}>Sil</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Authors;