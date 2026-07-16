import { useState, useEffect } from 'react';

function Members() {
  const [members, setMembers] = useState([]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');

  const fetchMembers = () => {
    fetch('http://localhost:8080/api/members')
      .then(res => res.json())
      .then(data => setMembers(data.content))
      .catch(err => console.error(err));
  };

  useEffect(() => { fetchMembers(); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    fetch('http://localhost:8080/api/members', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, registrationDate: today })
    })
      .then(res => res.json())
      .then(() => {
        setFullName('');
        setEmail('');
        fetchMembers();
      });
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/api/members/${id}`, { method: 'DELETE' })
      .then(() => fetchMembers());
  };

  return (
    <div>
      <h2>Üzvlər</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input placeholder="Ad Soyad" value={fullName} onChange={e => setFullName(e.target.value)} style={{ marginRight: '10px', padding: '8px' }} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ marginRight: '10px', padding: '8px' }} />
        <button type="submit" style={{ padding: '8px 16px' }}>Əlavə et</button>
      </form>
      <ul>
        {members.map(m => (
          <li key={m.id} style={{ marginBottom: '8px' }}>
            {m.fullName} — {m.email}
            <button onClick={() => handleDelete(m.id)} style={{ marginLeft: '10px' }}>Sil</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Members;