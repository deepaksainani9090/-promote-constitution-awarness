import "./App.css";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Educator from "./pages/Educator";
import Users from "./pages/Users";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Rights from "./pages/Rights";
import Articles from "./pages/Articles";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/Login" />} />

        <Route path="/home" element={<Home />} />
        <Route path="/rights" element={<Rights />} />
        <Route path="/articles" element={<Articles />} />

        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/educator" element={<Educator />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </Router>
  );
}

export default App;