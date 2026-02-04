import React, { useState, useEffect, useRef } from "react";

function NotesApp() {
  const [notes, setNotes] = useState(() => {
    // ✅ Strong Load from localStorage (best way)
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const inputRef = useRef(null);

  // ✅ Save notes whenever notes change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // ✅ Auto Focus
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // ✅ Add or Update Note
  const handleAdd = () => {
    if (text.trim() === "") return;

    if (editId) {
      setNotes(
        notes.map((note) =>
          note.id === editId ? { ...note, text: text } : note
        )
      );
      setEditId(null);
    } else {
      const newNote = {
        id: Date.now(),
        text: text,
        date: new Date().toLocaleString(),
      };

      setNotes([newNote, ...notes]);
    }

    setText("");
  };

  // ✅ Delete Note
  const handleDelete = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  // ✅ Edit Note
  const handleEdit = (note) => {
    setText(note.text);
    setEditId(note.id);
    inputRef.current.focus();
  };

  // ✅ Delete All Notes
  const deleteAll = () => {
    setNotes([]);
    localStorage.removeItem("notes"); // ✅ Clear storage properly
  };

  // ✅ Search Filter
  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="main">
      {/* ✅ Background Video */}
      <video autoPlay loop muted className="bg-video">
        <source src="/study.mp4" type="video/mp4" />
      </video>

      {/* ✅ Container */}
      <div className="container">
        <h1>📚 Study Notes App</h1>

        {/* ✅ Search Bar */}
        <input
          className="search"
          type="text"
          placeholder="Search Notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* ✅ Input Section */}
        <div className="input-box">
          <input
            ref={inputRef}
            type="text"
            placeholder="Write a note..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button onClick={handleAdd}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* ✅ Notes Display */}
        <div className="notes-list">
          {filteredNotes.length === 0 ? (
            <p className="empty">No notes found ✍️</p>
          ) : (
            filteredNotes.map((note) => (
              <div key={note.id} className="note">
                <div>
                  <p>{note.text}</p>
                  <small>{note.date}</small>
                </div>

                <div className="btns">
                  <button onClick={() => handleEdit(note)}>✏️</button>
                  <button onClick={() => handleDelete(note.id)}>🗑️</button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* ✅ Delete All */}
        {notes.length > 0 && (
          <button className="deleteAll" onClick={deleteAll}>
            Delete All Notes
          </button>
        )}
      </div>
    </div>
  );
}

export default NotesApp;
