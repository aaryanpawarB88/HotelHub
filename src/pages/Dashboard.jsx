<<<<<<< HEAD
import { Link } from "react-router-dom";

function Dashboard() {
  const stats = [
    {
      title: "Connected Hotels",
      value: "18",
      icon: "🏨",
      color: "blue",
    },
    {
      title: "Available Inventory",
      value: "125",
      icon: "📦",
      color: "green",
    },
    {
      title: "Pending Requests",
      value: "08",
      icon: "📋",
      color: "orange",
    },
    {
      title: "Available Workforce",
      value: "24",
      icon: "👥",
      color: "purple",
    },
  ];

  const activities = [
    {
      activity: "Milk stock requested",
      hotel: "Grand Palace Hotel",
      status: "Pending",
      date: "10 Dec 2026",
    },
    {
      activity: "Vegetable stock offered",
      hotel: "Royal Garden Hotel",
      status: "Completed",
      date: "10 Dec 2026",
    },
    {
      activity: "Chef workforce requested",
      hotel: "Sunrise Hotel",
      status: "Approved",
      date: "09 Dec 2026",
    },
    {
      activity: "Rice stock requested",
      hotel: "City View Hotel",
      status: "Pending",
      date: "09 Dec 2026",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="container-fluid px-4 py-4">
        {/* Dashboard Header */}

        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <div>
            <h2 className="fw-bold">Dashboard</h2>
            <p className="text-muted">
              Welcome back! Here is your hotel network overview.
            </p>
          </div>

          <div className="dashboard-date">📅 10 December 2026</div>
        </div>

        {/* Statistics Cards */}

        <div className="row g-4 mb-4">
          {stats.map((item, index) => (
            <div className="col-sm-6 col-xl-3" key={index}>
              <div className="stat-card">
                <div className={`stat-icon ${item.color}`}>{item.icon}</div>

                <div>
                  <p className="text-muted mb-1">{item.title}</p>
                  <h3 className="fw-bold mb-0">{item.value}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}

        <div className="dashboard-box mb-4">
          <h4 className="fw-bold mb-3">Quick Actions</h4>

          <div className="row g-3">
            <div className="col-md-3">
              <Link to="/inventory" className="quick-action">
                <span>📦</span>
                <p>Manage Inventory</p>
              </Link>
            </div>

            <div className="col-md-3">
              <Link to="/stock-exchange" className="quick-action">
                <span>🔄</span>
                <p>Stock Exchange</p>
              </Link>
            </div>

            <div className="col-md-3">
              <Link to="/workforce" className="quick-action">
                <span>👥</span>
                <p>Workforce</p>
              </Link>
            </div>

            <div className="col-md-3">
              <Link to="/hotels" className="quick-action">
                <span>🏨</span>
                <p>Explore Hotels</p>
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Activities */}

        <div className="dashboard-box">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold mb-0">Recent Activities</h4>

            <button className="btn btn-outline-primary btn-sm">View All</button>
          </div>

          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Activity</th>
                  <th>Hotel</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {activities.map((item, index) => (
                  <tr key={index}>
                    <td>{item.activity}</td>
                    <td>{item.hotel}</td>
                    <td>
                      <span
                        className={`status-badge ${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
=======
import { Link } from "react-router-dom";

function Dashboard() {
  const stats = [
    {
      title: "Connected Hotels",
      value: "18",
      icon: "🏨",
      color: "blue",
    },
    {
      title: "Available Inventory",
      value: "125",
      icon: "📦",
      color: "green",
    },
    {
      title: "Pending Requests",
      value: "08",
      icon: "📋",
      color: "orange",
    },
    {
      title: "Available Workforce",
      value: "24",
      icon: "👥",
      color: "purple",
    },
  ];

  const activities = [
    {
      activity: "Milk stock requested",
      hotel: "Grand Palace Hotel",
      status: "Pending",
      date: "10 Dec 2026",
    },
    {
      activity: "Vegetable stock offered",
      hotel: "Royal Garden Hotel",
      status: "Completed",
      date: "10 Dec 2026",
    },
    {
      activity: "Chef workforce requested",
      hotel: "Sunrise Hotel",
      status: "Approved",
      date: "09 Dec 2026",
    },
    {
      activity: "Rice stock requested",
      hotel: "City View Hotel",
      status: "Pending",
      date: "09 Dec 2026",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="container-fluid px-4 py-4">
        {/* Dashboard Header */}

        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <div>
            <h2 className="fw-bold">Dashboard</h2>
            <p className="text-muted">
              Welcome back! Here is your hotel network overview.
            </p>
          </div>

          <div className="dashboard-date">📅 10 December 2026</div>
        </div>

        {/* Statistics Cards */}

        <div className="row g-4 mb-4">
          {stats.map((item, index) => (
            <div className="col-sm-6 col-xl-3" key={index}>
              <div className="stat-card">
                <div className={`stat-icon ${item.color}`}>{item.icon}</div>

                <div>
                  <p className="text-muted mb-1">{item.title}</p>
                  <h3 className="fw-bold mb-0">{item.value}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}

        <div className="dashboard-box mb-4">
          <h4 className="fw-bold mb-3">Quick Actions</h4>

          <div className="row g-3">
            <div className="col-md-3">
              <Link to="/inventory" className="quick-action">
                <span>📦</span>
                <p>Manage Inventory</p>
              </Link>
            </div>

            <div className="col-md-3">
              <Link to="/stock-exchange" className="quick-action">
                <span>🔄</span>
                <p>Stock Exchange</p>
              </Link>
            </div>

            <div className="col-md-3">
              <Link to="/workforce" className="quick-action">
                <span>👥</span>
                <p>Workforce</p>
              </Link>
            </div>

            <div className="col-md-3">
              <Link to="/hotels" className="quick-action">
                <span>🏨</span>
                <p>Explore Hotels</p>
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Activities */}

        <div className="dashboard-box">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold mb-0">Recent Activities</h4>

            <button className="btn btn-outline-primary btn-sm">View All</button>
          </div>

          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Activity</th>
                  <th>Hotel</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {activities.map((item, index) => (
                  <tr key={index}>
                    <td>{item.activity}</td>
                    <td>{item.hotel}</td>
                    <td>
                      <span
                        className={`status-badge ${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
>>>>>>> origin/main
