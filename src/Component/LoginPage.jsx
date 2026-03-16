import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    setError("");
    
    // Call onLogin function from App
    onLogin(email, password);
    
    // Redirect to home page
    navigate("/");
  };

  const goToRegister = () => {
    navigate("/register");
  };

  const goToHome = () => {
    navigate("/");
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2 className="login-title">Login</h2>
        
        {error && <p className="error-message">{error}</p>}
        
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            className="form-input"
          />
        </div>
        
        <button type="submit" className="login-button">
          Login
        </button>
        
        <p className="register-link">
          Don't have an account?{" "}
          <span onClick={goToRegister} className="link">
            Sign up
          </span>
        </p>
        
        <p className="home-link">
          <span onClick={goToHome} className="link">
            Back to Home
          </span>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;