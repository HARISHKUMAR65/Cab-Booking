import '../App.css';
import logo from "./image/logo.png";
//import { useNavigate } from "react-router-dom";

export default function Header({ authenticate }) {
  //const navigate = useNavigate();

  function logoutUser() {
    localStorage.clear();
    window.location.reload();
  }

  return (
    <div className='header'>
    <header className="header-container">
      {/* Logo */}
      <div className="logo">
        <a href="/">
          <img src={logo} alt="Cab Booking Application Logo" />
        </a>
      </div>

      {/* Navigation Menu */}
      <nav className="nav" aria-label="Main navigation">
        <ul className="menu">
          <li><a href="/about">About Us</a></li>
          <li><a href="/service">Service</a></li>
          <li><a href="/steps">Steps</a></li>
          <li><a href="/book">Book Now</a></li>
          {/* Conditional Login/Logout */}
          {!authenticate ? (
            <li>
              <a href="/login">
                <button className="button-login">Login</button>
              </a>
            </li>
          ) : (
            <li>
              <button className="button" onClick={logoutUser}>
                Logout
              </button>
            </li>
          )}
        </ul>
      </nav>
    </header>
    </div>
  );
}
