import { useState, useEffect } from "react";

function NoteInput({ addOrUpdateNote, editNote }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (editNote !== null) {
      setText(editNote);
    }
  }, [editNote]);

  const handleSave = () => {
    if (text.trim() === "") return alert("Write something!");
    addOrUpdateNote(text);
    setText("");
  };

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your note..."
      />
      <br />
      <button onClick={handleSave}>
        {editNote ? "Update Note" : "Save Note"}
      </button>
    </div>
  );
}

export default NoteInput;
