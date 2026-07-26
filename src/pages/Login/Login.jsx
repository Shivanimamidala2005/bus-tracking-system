import "./Login.css";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const data = await loginUser(email, password);

      // Save user and token
      login(data.user, data.token);

      // Redirect based on role
      if (data.user.role === "student") {
        navigate("/student");
      } else if (data.user.role === "driver") {
        navigate("/driver");
      } else if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        setError("Invalid user role.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Left Side */}
      <div className="login-left">
        <h1>Smart Bus Tracker</h1>

        <p>
          Real-time bus tracking, ETA prediction and live route updates for
          students and staff.
        </p>

        <div className="features">
          <p>✔ Live Tracking</p>
          <p>✔ Accurate ETA</p>
          <p>✔ Safe & Reliable Transport</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="login-right">
        <div className="login-box">
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

          <button onClick={handleLogin} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="small-text">Forgot password?</p>
        </div>
      </div>
    </div>
  );
}
