import "./Landing.css";

export default function Landing() {
  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">🚌 Smart Bus Tracker</div>

        <ul className="nav-links">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#features">Features</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <button className="login-btn">Login</button>
      </nav>

      {/* Hero Section */}

      <section className="hero" id="home">
        <div className="hero-left">
          <h1>
            Track Your College Bus in
            <span> Real-Time</span>
          </h1>

          <p>
            A smart web-based system that allows students to track buses, view
            estimated arrival time, and receive live updates.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Get Started</button>

            <button className="secondary-btn">Learn More</button>
          </div>
        </div>

        <div className="hero-right">
          <div className="bus-card">
            <div className="bus-icon">🚌</div>

            <h2>Live Bus Tracking</h2>

            <p>Bus No : AP39 AB 1234</p>

            <p>Status : On Route</p>

            <p>ETA : 12 Minutes</p>
          </div>
        </div>
      </section>

      {/* Features */}

      <section className="features" id="features">
        <h2>Key Features</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>📍 Live Tracking</h3>
            <p>Track buses in real-time on the map.</p>
          </div>

          <div className="feature-card">
            <h3>⏰ ETA Prediction</h3>
            <p>Know exactly when the bus arrives.</p>
          </div>

          <div className="feature-card">
            <h3>🛣 Route Details</h3>
            <p>View all bus routes and stops.</p>
          </div>

          <div className="feature-card">
            <h3>👨‍🎓 Student Dashboard</h3>
            <p>Track buses with a simple dashboard.</p>
          </div>

          <div className="feature-card">
            <h3>🚍 Driver Dashboard</h3>
            <p>Drivers can update trip information.</p>
          </div>

          <div className="feature-card">
            <h3>📊 Admin Dashboard</h3>
            <p>Manage buses, drivers and routes.</p>
          </div>
        </div>
      </section>

      {/* About */}

      <section className="about" id="about">
        <h2>About The Project</h2>

        <p>
          The Smart Bus Tracking System helps students locate buses, estimate
          arrival times, and receive live updates. It improves safety, reduces
          waiting time, and provides better transportation management for
          educational institutions.
        </p>
      </section>

      {/* Contact */}

      <section className="contact" id="contact">
        <h2>Contact</h2>

        <p>Email : smartbus@gmail.com</p>

        <p>Phone : +91 9876543210</p>

        <p>Location : Your College Name</p>
      </section>

      {/* Footer */}

      <footer>
        <p>© 2026 Smart Bus Tracking System. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
