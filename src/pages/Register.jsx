<<<<<<< HEAD

import { useState } from 'react';
import { Link } from 'react-router-dom';

function Register() {

  const [formData, setFormData] = useState({
    hotelName: '',
    ownerName: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    alert('Registration form submitted. Database connection is not ready yet.');
  };

  return (
    <div className="auth-section">

      <div className="register-card">

        <h2 className="text-center fw-bold">Register Your Hotel</h2>

        <p className="text-center text-muted mb-4">
          Join the HOTEL HUB network
        </p>

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Hotel Name</label>
              <input
                type="text"
                name="hotelName"
                className="form-control"
                placeholder="Enter hotel name"
                value={formData.hotelName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Owner Name</label>
              <input
                type="text"
                name="ownerName"
                className="form-control"
                placeholder="Enter owner name"
                value={formData.ownerName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                className="form-control"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12 mb-3">
              <label className="form-label">Hotel Address</label>
              <textarea
                name="address"
                className="form-control"
                placeholder="Enter complete hotel address"
                rows="3"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-control"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <button type="submit" className="btn btn-primary w-100 mt-3">
            Register Hotel
          </button>

        </form>

        <p className="text-center mt-4">
          Already registered? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
=======

import { useState } from 'react';
import { Link } from 'react-router-dom';

function Register() {

  const [formData, setFormData] = useState({
    hotelName: '',
    ownerName: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    alert('Registration form submitted. Database connection is not ready yet.');
  };

  return (
    <div className="auth-section">

      <div className="register-card">

        <h2 className="text-center fw-bold">Register Your Hotel</h2>

        <p className="text-center text-muted mb-4">
          Join the HOTEL HUB network
        </p>

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Hotel Name</label>
              <input
                type="text"
                name="hotelName"
                className="form-control"
                placeholder="Enter hotel name"
                value={formData.hotelName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Owner Name</label>
              <input
                type="text"
                name="ownerName"
                className="form-control"
                placeholder="Enter owner name"
                value={formData.ownerName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                className="form-control"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12 mb-3">
              <label className="form-label">Hotel Address</label>
              <textarea
                name="address"
                className="form-control"
                placeholder="Enter complete hotel address"
                rows="3"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-control"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <button type="submit" className="btn btn-primary w-100 mt-3">
            Register Hotel
          </button>

        </form>

        <p className="text-center mt-4">
          Already registered? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
>>>>>>> origin/main
