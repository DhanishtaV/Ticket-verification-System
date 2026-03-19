import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username && password) {
      navigate("/dashboard");
    } else {
      alert("Please enter credentials");
    }
  };

  return (
    <div className="flex-center page-container pt-20">
      <div className="auth-card glass-card hover-lift fade-in p-8 md:p-12 max-w-sm w-full mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4">
            Organizer Login
          </h2>
          <p className="subtitle text-muted">Sign in to manage your events</p>
        </div>
        
        <div className="form-container">
          <div className="input-group">
            <label>Username</label>
            <input
              className="premium-input w-full"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          
          <div className="input-group">
            <label>Password</label>
            <input
              className="premium-input w-full"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <button 
            className="btn btn-primary w-full mt-4 hover-lift"
            onClick={handleLogin}
          >
            Sign In → 
          </button>
        </div>
      </div>
    </div>
  );
}
