import React, { useState } from 'react';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!email.includes('@')) newErrors.email = 'Email must contain @';
    if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'email') setEmail(value);
    if (name === 'password') setPassword(value);
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSuccess(true);
    }
  };

  const isValid = email.includes('@') && password.length >= 6;

  return (
    <div style={{ maxWidth: 400, margin: '20px auto', padding: 20, background: '#f7f7f7', borderRadius: 10 }}>
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: 16 }}>
          <label>Email:</label><br />
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleChange}
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
          />
          {errors.email && <div style={{ color: 'red', fontSize: 13 }}>{errors.email}</div>}
        </div>
        <div style={{ marginBottom: 16 }}>
          <label>Password:</label><br />
          <input
            type="password"
            name="password"
            value={password}
            onChange={handleChange}
            style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
          />
          {errors.password && <div style={{ color: 'red', fontSize: 13 }}>{errors.password}</div>}
        </div>
        <button type="submit" disabled={!isValid} style={{ padding: '10px 20px', borderRadius: 4, background: isValid ? '#1976d2' : '#aaa', color: '#fff', border: 'none', cursor: isValid ? 'pointer' : 'not-allowed' }}>
          Login
        </button>
        {success && <div style={{ color: 'green', marginTop: 16 }}>Login successful!</div>}
      </form>
    </div>
  );
}

export default LoginForm;
