import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: "#222", padding: "15px" }}>
      <Link style={{ color: "white", marginRight: "15px" }} to="/">Home</Link>
      <Link style={{ color: "white", marginRight: "15px" }} to="/rights">Rights</Link>
      <Link style={{ color: "white" }} to="/articles">Articles</Link>
    </nav>
  );
}

export default Navbar;