import React, { useState } from 'react';
import axios from 'axios';

const LoginPage = function(props) {
  const onLogin = props.onLogin;
  const onSwitchToRegister = props.onSwitchToRegister;

  if (typeof onLogin !== 'function') {
    console.error('ERROR: onLogin is not a function', onLogin);
  }
  if (typeof onSwitchToRegister !== 'function') {
    console.error('ERROR: onSwitchToRegister is not a function', onSwitchToRegister);
  }

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = function(e) {
    const name = e.target.name;
    const value = e.target.value;
    setFormData(function(prev) {
      const updated = {};
      Object.assign(updated, prev);
      updated[name] = value;
      return updated;
    });
    setError('');
  };

  const handleSubmit = function(e) {
    e.preventDefault();
    setLoading(true);

    axios.post('http://localhost:5000/api/auth/login', {
      email: formData.email,
      password: formData.password
    })
      .then(function(response) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        console.log("Login successful, calling onLogin with:", response.data.user);
        if (typeof onLogin === 'function') {
          onLogin(response.data.user);
        } else {
          console.error('onLogin is not a function!', typeof onLogin);
        }
      })
      .catch(function(err) {
        setError(err.response && err.response.data ? err.response.data.message : 'Login failed. Please try again.');
      })
      .then(function() {
        setLoading(false);
      });
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#f0f4f8'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#3b82f6',
          marginBottom: '10px',
          fontSize: '28px'
        }}>
          Sign In
        </h1>
        <p style={{
          textAlign: 'center',
          color: '#6b7280',
          marginBottom: '30px',
          fontSize: '14px'
        }}>
          Welcome back to Employee Management System
        </p>

        {error && (
          <div style={{
            backgroundColor: '#fee2e2',
            color: '#dc2626',
            padding: '12px',
            borderRadius: '4px',
            marginBottom: '20px',
            fontSize: '14px',
            border: '1px solid #fecaca'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              marginBottom: '6px',
              color: '#374151',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              marginBottom: '6px',
              color: '#374151',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: loading ? '#9ca3af' : '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = '#2563eb')}
            onMouseLeave={(e) => !loading && (e.target.style.backgroundColor = '#3b82f6')}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div style={{
          textAlign: 'center',
          borderTop: '1px solid #e5e7eb',
          paddingTop: '20px',
          marginTop: '20px'
        }}>
          <p style={{
            color: '#6b7280',
            fontSize: '14px',
            margin: 0
          }}>
            Don't have an account?
            <button
              onClick={onSwitchToRegister}
              style={{
                background: 'none',
                border: 'none',
                color: '#3b82f6',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                marginLeft: '4px'
              }}
            >
              Create one
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
