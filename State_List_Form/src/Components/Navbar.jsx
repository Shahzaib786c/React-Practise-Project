import "../App.css";
import { NavLink } from "react-router-dom";
// import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">MyNavbar</div>
        <div navlinks>
          <NavLink  to="/">Home</NavLink>
          <NavLink to="/About">About</NavLink>
          <NavLink to="/Contact">Contact</NavLink>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
