import { useNavigate } from "react-router-dom";

function Users() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* Sidebar */}
      <div style={{
        width: "220px",
        backgroundColor: "#14532d",
        color: "white",
        padding: "20px"
      }}>
        <h2>User Panel</h2>
        <hr />

        <p style={{ cursor: "pointer" }}>Dashboard</p>
        <p style={{ cursor: "pointer" }}>View Articles</p>
        <p style={{ cursor: "pointer" }}>View Rights</p>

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
        <h1>Welcome User 👤</h1>

        <div className="card">
          <h3>Total Articles Available: 12</h3>
        </div>

        <div className="card">
          <h3>Total Rights Available: 8</h3>
        </div>

      </div>

    </div>
  );
}

export default Users;