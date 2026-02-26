import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* Sidebar */}
      <div style={{
        width: "220px",
        backgroundColor: "#1e3a5f",
        color: "white",
        padding: "20px"
      }}>
        <h2>Admin Panel</h2>
        <hr />

        <p style={{ cursor: "pointer" }}>Dashboard</p>
        <p style={{ cursor: "pointer" }}>Manage Users</p>
        <p style={{ cursor: "pointer" }}>Manage Educators</p>
        <p style={{ cursor: "pointer" }}>Manage Articles</p>
        <p style={{ cursor: "pointer" }}>Manage Rights</p>

        <button
          onClick={handleLogout}
          style={{
            marginTop: "20px",
            backgroundColor: "red",
            padding: "8px",
            width: "100%",
            border: "none",
            color: "white",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "40px" }}>
        <h1>Welcome Admin 👑</h1>

        <div className="card">
          <h3>Total Users: 25</h3>
        </div>

        <div className="card">
          <h3>Total Educators: 5</h3>
        </div>

        <div className="card">
          <h3>Total Articles: 12</h3>
        </div>

        <div className="card">
          <h3>Total Rights: 8</h3>
        </div>
      </div>

    </div>
  );
}

export default Admin;