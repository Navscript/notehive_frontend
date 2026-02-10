import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BASE_URL } from "../config";

function Rooms() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await fetch(`${BASE_URL}/rooms`);
        const data = await res.json();
        setRooms(data.rooms || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchRooms();
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2>All Rooms</h2>

        {rooms.length === 0 ? (
          <p>No rooms created yet</p>
        ) : (
          <ul>
            {rooms.map((room) => (
              <li key={room._id}>
                <Link to={`/room/${room._id}`}>
                  {room.roomName}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Rooms;
