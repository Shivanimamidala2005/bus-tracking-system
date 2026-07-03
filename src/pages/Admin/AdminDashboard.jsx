import "./AdminDashboard.css";

export default function AdminDashboard() {
  return (
    <div className="admin-container">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <h2>Admin Panel</h2>

        <ul>
          <li>Dashboard</li>
          <li>Buses</li>
          <li>Drivers</li>
          <li>Routes</li>
          <li>Students</li>
          <li>Reports</li>
        </ul>
      </div>

      {/* Main Section */}
      <div className="admin-main">
        <div className="admin-header">
          <h1>System Overview</h1>
          <p>Manage and monitor all transport operations</p>
        </div>

        {/* Stats Cards */}
        <div className="stats">
          <div className="stat-card">
            <h3>Total Buses</h3>
            <p>12</p>
          </div>

          <div className="stat-card">
            <h3>Drivers</h3>
            <p>8</p>
          </div>

          <div className="stat-card">
            <h3>Routes</h3>
            <p>5</p>
          </div>

          <div className="stat-card">
            <h3>Students</h3>
            <p>320</p>
          </div>
        </div>

        {/* Table Section */}
        <div className="table-section">
          <h2>Recent Activity</h2>

          <table>
            <thead>
              <tr>
                <th>Bus</th>
                <th>Driver</th>
                <th>Route</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>AP39 AB 1234</td>
                <td>Ravi</td>
                <td>Hostel → College</td>
                <td>On Route</td>
              </tr>

              <tr>
                <td>AP28 XY 7788</td>
                <td>Shankar</td>
                <td>City → Campus</td>
                <td>Arrived</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
