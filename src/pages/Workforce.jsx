<<<<<<< HEAD
import { useState } from "react";

function Workforce() {
  const [staff, setStaff] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      role: "Chef",
      hotel: "Grand Palace Hotel",
      availability: "Available",
    },
    {
      id: 2,
      name: "Amit Patil",
      role: "Waiter",
      hotel: "Royal Garden Hotel",
      availability: "Available",
    },
    {
      id: 3,
      name: "Sneha More",
      role: "Receptionist",
      hotel: "Sunrise Hotel",
      availability: "Available",
    },
  ]);

  const [requests, setRequests] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    hotel: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addStaff = (e) => {
    e.preventDefault();

    const newStaff = {
      id: Date.now(),
      ...formData,
      availability: "Available",
    };

    setStaff([...staff, newStaff]);

    setFormData({
      name: "",
      role: "",
      hotel: "",
    });
  };

  const requestStaff = (person) => {
    const newRequest = {
      id: Date.now(),
      name: person.name,
      role: person.role,
      hotel: person.hotel,
      status: "Pending",
    };

    setRequests([...requests, newRequest]);

    alert("Workforce request submitted!");
  };

  return (
    <div className="workforce-page container">
      <h2>Workforce Management</h2>
      <p>Connect with available staff from other hotels.</p>

      {/* Add Staff Form */}
      <div className="workforce-box">
        <h4>Add Staff Availability</h4>

        <form onSubmit={addStaff}>
          <input
            type="text"
            name="name"
            placeholder="Staff Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="">Select Staff Role</option>
            <option value="Chef">Chef</option>
            <option value="Waiter">Waiter</option>
            <option value="Receptionist">Receptionist</option>
            <option value="Housekeeping">Housekeeping</option>
            <option value="Manager">Manager</option>
          </select>

          <input
            type="text"
            name="hotel"
            placeholder="Hotel Name"
            value={formData.hotel}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-primary">
            Add Staff
          </button>
        </form>
      </div>

      {/* Available Staff */}
      <div className="workforce-box">
        <h4>Available Staff</h4>

        <div className="row">
          {staff.map((person) => (
            <div className="col-md-4 mb-3" key={person.id}>
              <div className="staff-card">
                <h5>{person.name}</h5>
                <p>
                  <strong>Role:</strong> {person.role}
                </p>
                <p>
                  <strong>Hotel:</strong> {person.hotel}
                </p>

                <span className="staff-status">{person.availability}</span>

                <button
                  className="btn btn-success mt-3 w-100"
                  onClick={() => requestStaff(person)}
                >
                  Request Staff
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* My Requests */}
      <div className="workforce-box">
        <h4>My Workforce Requests</h4>

        {requests.length === 0 ? (
          <p>No workforce requests yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Staff Name</th>
                  <th>Role</th>
                  <th>Hotel</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.name}</td>
                    <td>{request.role}</td>
                    <td>{request.hotel}</td>
                    <td>{request.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Workforce;
=======
import { useState } from "react";

function Workforce() {
  const [staff, setStaff] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      role: "Chef",
      hotel: "Grand Palace Hotel",
      availability: "Available",
    },
    {
      id: 2,
      name: "Amit Patil",
      role: "Waiter",
      hotel: "Royal Garden Hotel",
      availability: "Available",
    },
    {
      id: 3,
      name: "Sneha More",
      role: "Receptionist",
      hotel: "Sunrise Hotel",
      availability: "Available",
    },
  ]);

  const [requests, setRequests] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    hotel: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addStaff = (e) => {
    e.preventDefault();

    const newStaff = {
      id: Date.now(),
      ...formData,
      availability: "Available",
    };

    setStaff([...staff, newStaff]);

    setFormData({
      name: "",
      role: "",
      hotel: "",
    });
  };

  const requestStaff = (person) => {
    const newRequest = {
      id: Date.now(),
      name: person.name,
      role: person.role,
      hotel: person.hotel,
      status: "Pending",
    };

    setRequests([...requests, newRequest]);

    alert("Workforce request submitted!");
  };

  return (
    <div className="workforce-page container">
      <h2>Workforce Management</h2>
      <p>Connect with available staff from other hotels.</p>

      {/* Add Staff Form */}
      <div className="workforce-box">
        <h4>Add Staff Availability</h4>

        <form onSubmit={addStaff}>
          <input
            type="text"
            name="name"
            placeholder="Staff Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="">Select Staff Role</option>
            <option value="Chef">Chef</option>
            <option value="Waiter">Waiter</option>
            <option value="Receptionist">Receptionist</option>
            <option value="Housekeeping">Housekeeping</option>
            <option value="Manager">Manager</option>
          </select>

          <input
            type="text"
            name="hotel"
            placeholder="Hotel Name"
            value={formData.hotel}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-primary">
            Add Staff
          </button>
        </form>
      </div>

      {/* Available Staff */}
      <div className="workforce-box">
        <h4>Available Staff</h4>

        <div className="row">
          {staff.map((person) => (
            <div className="col-md-4 mb-3" key={person.id}>
              <div className="staff-card">
                <h5>{person.name}</h5>
                <p>
                  <strong>Role:</strong> {person.role}
                </p>
                <p>
                  <strong>Hotel:</strong> {person.hotel}
                </p>

                <span className="staff-status">{person.availability}</span>

                <button
                  className="btn btn-success mt-3 w-100"
                  onClick={() => requestStaff(person)}
                >
                  Request Staff
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* My Requests */}
      <div className="workforce-box">
        <h4>My Workforce Requests</h4>

        {requests.length === 0 ? (
          <p>No workforce requests yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Staff Name</th>
                  <th>Role</th>
                  <th>Hotel</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.name}</td>
                    <td>{request.role}</td>
                    <td>{request.hotel}</td>
                    <td>{request.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Workforce;
>>>>>>> origin/main
