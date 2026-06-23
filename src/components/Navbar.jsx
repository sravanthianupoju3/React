import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", backgroundColor: "#eee" }}>
      <Link to="/" style={{ marginRight: "15px" }}>
        Home
      </Link>

      <Link to="/students" style={{ marginRight: "15px" }}>
        Students
      </Link>

      <Link to="/about">
        About
      </Link>
    </nav>
  );
}

export default Navbar;