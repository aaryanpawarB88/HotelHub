<<<<<<< HEAD

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert('Please fill all fields');
      return;
    }

    alert('Login form submitted. Backend authentication is not connected yet.');
  };

  return (
    <div className="auth-section">
      <div className="auth-card">

        <h2 className="text-center fw-bold">Welcome Back</h2>
        <p className="text-center text-muted">
          Login to your HOTEL HUB account
        </p>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>

        </form>

        <p className="text-center mt-4">
          Don't have an account?{' '}
          <Link to="/register">Register Hotel</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
=======

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert('Please fill all fields');
      return;
    }

    alert('Login form submitted. Backend authentication is not connected yet.');
  };

  return (
    <div className="auth-section">
      <div className="auth-card">

        <h2 className="text-center fw-bold">Welcome Back</h2>
        <p className="text-center text-muted">
          Login to your HOTEL HUB account
        </p>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>

        </form>

        <p className="text-center mt-4">
          Don't have an account?{' '}
          <Link to="/register">Register Hotel</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
>>>>>>> origin/main
