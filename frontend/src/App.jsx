import React, { useEffect, useState } from "react";

const API_BASE = "/api"; // via proxy in docker-compose, backend origine

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/notes/`)
      .then((r) => r.json())
      .then(setNotes)
      .catch(console.error);
  }, []);

  function createNote(e) {
    e.preventDefault();
    fetch(`${API_BASE}/notes/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    })
      .then((r) => r.json())
      .then((n) => {
        setNotes([n, ...notes]);
        setTitle("");
        setContent("");
      });
  }

  function deleteNote(id) {
    fetch(`${API_BASE}/notes/${id}/`, { method: "DELETE" }).then(() => {
      setNotes(notes.filter((n) => n.id !== id));
    });
  }

  function startEdit(note) {
    setEditing(note.id);
    setTitle(note.title);
    setContent(note.content);
  }

  function submitEdit(e) {
    e.preventDefault();
    fetch(`${API_BASE}/notes/${editing}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    })
      .then((r) => r.json())
      .then((updated) => {
        setNotes(notes.map((n) => (n.id === updated.id ? updated : n)));
        setEditing(null);
        setTitle("");
        setContent("");
      });
  }

  return (
    <div style={{ maxWidth: 800, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>Notes CRUD (React + Django)</h1>

      <form onSubmit={editing ? submitEdit : createNote}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Titre" required />
        <br />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Contenu" />
        <br />
        <button type="submit">{editing ? "Mettre à jour" : "Créer"}</button>
        {editing && <button onClick={() => { setEditing(null); setTitle(""); setContent("");}}>Annuler</button>}
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {notes.map((note) => (
          <li key={note.id} style={{ borderBottom: "1px solid #ddd", padding: "0.5rem 0" }}>
            <strong>{note.title}</strong>
            <p>{note.content}</p>
            <small>{new Date(note.created_at).toLocaleString()}</small>
            <br />
            <button onClick={() => startEdit(note)}>Edit</button>
            <button onClick={() => deleteNote(note.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
