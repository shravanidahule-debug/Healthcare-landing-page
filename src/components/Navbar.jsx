import './Navbar.css';
function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <span className="logo-icon">+</span>
        <span>CarePlus</span>
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About Us</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#doctors">Our Doctors</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <button className="appointment-btn">
        Book Appointment <span>→</span>
      </button>

    </nav>
  );
}

export default Navbar;
