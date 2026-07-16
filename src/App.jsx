import { useState } from 'react';
import Authors from './components/Authors';
import Books from './components/Books';
import Members from './components/Members';
import './App.css';

function App() {
  const [tab, setTab] = useState('authors');

  const tabStyle = (name) => ({
    padding: '10px 20px',
    marginRight: '10px',
    cursor: 'pointer',
    background: tab === name ? '#333' : '#eee',
    color: tab === name ? '#fff' : '#000',
    border: 'none',
    borderRadius: '4px'
  });

  return (
    <div style={{ maxWidth: '700px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Kitabxana İdarəetmə Sistemi</h1>
      <div style={{ marginBottom: '20px' }}>
        <button style={tabStyle('authors')} onClick={() => setTab('authors')}>Müəlliflər</button>
        <button style={tabStyle('books')} onClick={() => setTab('books')}>Kitablar</button>
        <button style={tabStyle('members')} onClick={() => setTab('members')}>Üzvlər</button>
      </div>

      {tab === 'authors' && <Authors />}
      {tab === 'books' && <Books />}
      {tab === 'members' && <Members />}
    </div>
  );
}

export default App;