import "./Login.css";

export default function Login() {
  return (
    <div className="login-container">
      {/* Left Side - Branding */}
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

      {/* Right Side - Form */}
      <div className="login-right">
        <div className="login-box">
          <h2>Login</h2>

          <input type="text" placeholder="Enter Email / ID" />
          <input type="password" placeholder="Enter Password" />

          <select>
            <option>Select Role</option>
            <option>Student</option>
            <option>Driver</option>
            <option>Admin</option>
          </select>

          <button>Login</button>

          <p className="small-text">Forgot password?</p>
        </div>
      </div>
    </div>
  );
}
