import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <h2 className="logo"> Hotel Management</h2>
            <ul className="nav-links">
                <li><Link to="/">Rooms</Link></li>
                <li><Link to="/reservation">Reserve Room</Link></li>
                <li><Link to="/reservations">Reservations</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;