import { useState } from "react";
import NoteInput from "./components/NoteInput";
import NotesList from "./components/NotesList";
import useLocalStorage from "./hooks/useLocalStorage";
import "./App.css";

function App() {
  const [notes, setNotes] = useLocalStorage("notes", []);
  const [editIndex, setEditIndex] = useState(null);

  const addOrUpdateNote = (note) => {
    if (editIndex !== null) {
      const updated = [...notes];
      updated[editIndex] = note;
      setNotes(updated);
      setEditIndex(null);
    } else {
      setNotes([...notes, note]);
    }
  };

  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  const editNote = (index) => {
    setEditIndex(index);
  };

  return (
    <div className="app">
      <h2>📝 Offline Notes App</h2>
      <NoteInput
        addOrUpdateNote={addOrUpdateNote}
        editNote={editIndex !== null ? notes[editIndex] : null}
      />
      <NotesList
        notes={notes}
        deleteNote={deleteNote}
        editNote={editNote}
      />
    </div>
  );
}

export default App;
