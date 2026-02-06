function NotesList({ notes, deleteNote, editNote }) {
  return (
    <ul>
      {notes.map((note, index) => (
        <li key={index}>
          {note}
          <div>
            <button onClick={() => editNote(index)}>✏ Edit</button>
            <button onClick={() => deleteNote(index)}>❌</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default NotesList;
