import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { BASE_URL } from "../config";

function Room() {
  const { roomId } = useParams();
  const navigate = useNavigate();

  const [roomName, setRoomName] = useState("");
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  // Fetch room name
  const fetchRoom = async () => {
    const res = await fetch(`${BASE_URL}/rooms/${roomId}`);
    const data = await res.json();
    setRoomName(data.room.roomName);
  };

  // Fetch notes
  const fetchNotes = async () => {
    const res = await fetch(`${BASE_URL}/notes/${roomId}`);
    const data = await res.json();
    setNotes(data.notes || []);
  };

  useEffect(() => {
    fetchRoom();
    fetchNotes();
  }, [roomId]);

  // Add note
  const addNote = async () => {
    if (!note.trim()) return;

    await fetch(`${BASE_URL}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomId, content: note }),
    });

    setNote("");
    fetchNotes();
  };

  return (
    <div className="container">
      {/* ROOM HEADER */}
      <div className="card">
        <h2>Room: {roomName}</h2>
        <p><b>Room ID:</b> {roomId}</p>
      </div>

      {/* ADD NOTE */}
      <div className="card">
        <h3>Add Note</h3>
        <textarea
          placeholder="Write your note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button onClick={addNote}>Add Note</button>
      </div>

      {/* NOTES LIST */}
      <div className="card">
        <h3>Notes</h3>
        <ul>
          {notes.map((n) => (
            <li key={n._id}>{n.content}</li>
          ))}
        </ul>
      </div>

      {/* GENERATE QUESTIONS */}
      <div className="card">
        <button onClick={() => navigate(`/generate/${roomId}`)}>
          Generate Questions & Answers
        </button>
      </div>
    </div>
  );
}

export default Room;
