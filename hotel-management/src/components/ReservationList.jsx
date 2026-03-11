import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchReservations } from "../redux/actions/reservationActions";
import "./ReservationList.css";

function ReservationList() {
    const dispatch = useDispatch();
    const reservations = useSelector(state => state.reservations.reservations);

    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState({});

    useEffect(() => {
        dispatch(fetchReservations());
    }, [dispatch]);

    const handleEdit = (res) => {
        setEditId(res.id);
        setEditData(res);
    };

    const handleChange = (e) => {
        setEditData({
            ...editData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async () => {
        await fetch(`http://localhost:5000/reservations/${editId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(editData)
        });

        setEditId(null);
        dispatch(fetchReservations());
    };

    return (
        <div className="reservation-container">
            <h2>Manage Reservations</h2>
            <div className="reservation-grid">
                {reservations && reservations.map(res => (
                    <div className="reservation-card" key={res.id}>
                        {editId === res.id ? (
                            <div className="edit-form">
                                <label>Guest Name</label>
                                <input
                                    name="name"
                                    value={editData.name}
                                    onChange={handleChange}
                                />
                                <label>Check In</label>
                                <input
                                    type="date"
                                    name="checkIn"
                                    value={editData.checkIn}
                                    onChange={handleChange}
                                />
                                <label>Check Out</label>
                                <input
                                    type="date"
                                    name="checkOut"
                                    value={editData.checkOut}
                                    onChange={handleChange}
                                />
                                <button onClick={handleUpdate} className="update-btn">
                                    Save Changes
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="card-header">
                                    <h3>{res.name}</h3>
                                    <span className="room-type">{res.roomType}</span>
                                </div>
                                <div className="card-body">
                                    <p><b>Room ID:</b> {res.roomId}</p>
                                    <p><b>Price:</b> ₹{res.price}</p>
                                    <p><b>Check In:</b> {res.checkIn}</p>
                                    <p><b>Check Out:</b> {res.checkOut}</p>
                                </div>
                                <button onClick={() => handleEdit(res)} className="edit-btn">
                                    Edit Details
                                </button>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ReservationList;