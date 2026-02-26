import { useNavigate } from "react-router-dom";

function Educator() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* Sidebar */}
      <div style={{
        width: "220px",
        backgroundColor: "#0a3d62",
        color: "white",
        padding: "20px"
      }}>
        <h2>Educator Panel</h2>
        <hr />

        <p style={{ cursor: "pointer" }}>Dashboard</p>
        <p style={{ cursor: "pointer" }}>Add Article</p>
        <p style={{ cursor: "pointer" }}>My Articles</p>
        <p style={{ cursor: "pointer" }}>Add Rights</p>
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
        <h1>Welcome Educator 🎓</h1>

        <div className="card">
          <h3>My Articles: 5</h3>
        </div>

        <div className="card">
          <h3>My Rights: 3</h3>
        </div>

      </div>

    </div>
  );
}

export default Educator;