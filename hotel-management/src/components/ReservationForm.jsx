import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchRooms } from "../redux/actions/roomActions";
import "./ReservationForm.css";

function ReservationForm() {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();

    const rooms = useSelector(state => state.rooms.rooms);
    const passedRoom = location.state?.room;

    useEffect(() => {
        if (rooms.length === 0) {
            dispatch(fetchRooms());
        }
    }, [dispatch, rooms.length]);

    const [form, setForm] = useState({
        name: "",
        roomId: passedRoom?.id || "",
        roomType: passedRoom?.type || "",
        price: passedRoom?.price || "",
        checkIn: "",
        checkOut: ""
    });

    const handleRoomChange = (e) => {
        const selectedRoomId = e.target.value;
        const selectedRoom = rooms.find(r => r.id.toString() === selectedRoomId);

        if (selectedRoom) {
            setForm({
                ...form,
                roomId: selectedRoom.id,
                roomType: selectedRoom.type,
                price: selectedRoom.price
            });
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.roomId) {
            alert("⚠️ Please select a room from the dropdown.");
            return;
        }
        if (!form.name || !form.checkIn || !form.checkOut) {
            alert("⚠️ Please fill all fields.");
            return;
        }

        await fetch("http://localhost:5000/reservations", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        });

        alert("✅ Reservation Successful!");
        navigate("/reservations");
    };

    return (
        <div className="form-container">
            <div className="form-card">
                <h2>Complete Your Booking</h2>
                <p className="subtitle">Experience luxury and comfort</p>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Guest Name</label>
                        <input type="text" name="name" placeholder="John Doe" value={form.name} onChange={handleChange} />
                    </div>

                    <div className="input-group">
                        <label>Select a Room</label>
                        <select value={form.roomId} onChange={handleRoomChange}>
                            <option value="" disabled>-- Choose a Room --</option>
                            {rooms.filter(r => r.available).map(room => (
                                <option key={room.id} value={room.id}>
                                    {room.type} Room - ₹{room.price}/night
                                </option>
                            ))}
                        </select>
                    </div>

                    {form.roomId && (
                        <div className="room-receipt">
                            <p><span>Type:</span> <strong>{form.roomType}</strong></p>
                            <p><span>Total Price:</span> <strong>₹{form.price}</strong></p>
                        </div>
                    )}

                    <div className="date-group">
                        <div className="input-group">
                            <label>Check In</label>
                            <input type="date" name="checkIn" value={form.checkIn} onChange={handleChange} />
                        </div>
                        <div className="input-group">
                            <label>Check Out</label>
                            <input type="date" name="checkOut" value={form.checkOut} onChange={handleChange} />
                        </div>
                    </div>

                    <button type="submit" className="submit-btn">Confirm Reservation</button>
                </form>
            </div>
        </div>
    );
}

export default ReservationForm;