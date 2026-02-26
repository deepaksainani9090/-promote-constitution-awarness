import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  const handleLogin = () => {
    if (username === "admin") {
      navigate("/admin");
    } else if (username === "educator") {
      navigate("/educator");
    } else if (username === "user") {
      navigate("/users");
    } else {
      alert("Invalid Username");
    }
  };

  return (
    <div className="page login-page">
      <h1>Login Page</h1>

      <input
        type="text"
        placeholder="Enter Username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <p>Try: admin / educator / user</p>
    </div>
  );
}

export default Login;