import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../config";

function Home() {
  const [roomName, setRoomName] = useState("");
  const navigate = useNavigate();

  const createRoom = async () => {
    if (!roomName.trim()) {
      alert("Room name cannot be empty");
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/rooms`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomName }),
      });

      const data = await res.json();

      if (!res.ok || !data.room) {
        alert("Failed to create room");
        return;
      }

      navigate(`/room/${data.room._id}`);
    } catch (err) {
      alert("Error creating room");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create Room</h2>

        <input
          type="text"
          placeholder="Enter room name"
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
        />

        <button onClick={createRoom}>Create Room</button>

        <br /><br />

        <button onClick={() => navigate("/rooms")}>
          View All Rooms
        </button>
      </div>
    </div>
  );
}

export default Home;
