import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="navbar-brand">FoodOrders</h2>
        <ul className="nav-links">
          <li>
            <Link to="/orders">Orders</Link>
          </li>
          <li>
            <Link to="/filter">Filter Search</Link>
          </li>
          <li>
            <Link to="/stats">Stats</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
