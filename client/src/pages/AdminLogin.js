import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const { login, loading } = useContext(AuthContext);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!form.email || !form.password) {
      setError('Please enter both email and password');
      return;
    }

    const loginSuccess = await login(form.email, form.password);
    
    if (loginSuccess) {
      setSuccess(true);
      setError('');
      // Redirect to dashboard after a short delay
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 1000);
    } else {
      setError('Invalid credentials. Please try again.');
      setSuccess(false);
    }
  };

  if (success) {
    return (
      <div className="admin-login-page">
        <div className="success-message">
          <h3>✅ Login Successful!</h3>
          <p>Welcome, Admin!</p>
          <Link to="/admin/dashboard" className="btn-login">Go to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-login-page">
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit} className="admin-login-form">
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input 
            id="email"
            name="email" 
            type="email"
            value={form.email} 
            onChange={handleChange} 
            placeholder="admin@caroil.com"
            disabled={loading}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input 
            id="password"
            name="password" 
            type="password" 
            value={form.password} 
            onChange={handleChange} 
            placeholder="Password"
            disabled={loading}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
        {error ? <div className="error-message">{error}</div> : null}
      </form>
      
      <div className="login-hint">
        <p><strong>Demo:</strong> admin@caroil.com / admin123</p>
      </div>
    </div>
  );
};

export default AdminLogin;
