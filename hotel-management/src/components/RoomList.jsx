import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRooms } from "../redux/actions/roomActions";
import { useNavigate } from "react-router-dom";
import "./RoomList.css";

function RoomList() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const rooms = useSelector(state => state.rooms.rooms);

    useEffect(() => {
        dispatch(fetchRooms());
    }, [dispatch]);

    const handleReserve = (room) => {
        navigate("/reservation", { state: { room } });
    };

    return (
        <div className="room-container">
            <h2>Available Rooms</h2>
            <div className="rooms">
                {rooms.map(room => (
                    <div className="room-card" key={room.id}>
                        <h3>{room.type} Room</h3>
                        <p>Price: ₹{room.price}</p>
                        <p>Status: <strong>{room.available ? "Available" : "Booked"}</strong></p>
                        <button 
                            onClick={() => handleReserve(room)}
                            disabled={!room.available}
                            className={!room.available ? "disabled-btn" : ""}
                        >
                            {room.available ? "Reserve" : "Unavailable"}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default RoomList;