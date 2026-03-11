function RoomDetails({ room }) {

    return (
        <div className="card">
            <div className="card-body">
                <h5>{room.type}</h5>
                <p>Price : ₹{room.price}</p>
                <p>Status : {room.available ? "Available" : "Booked"}</p>
            </div>
        </div>
    )

}

export default RoomDetails