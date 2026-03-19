import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const getLinkClass = (path) => {
    return location.pathname === path ? "nav-link active" : "nav-link";
  };

  return (
    <nav className="glass-navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand gradient-text">BlockPass</Link>
        <div className="nav-links">
          <Link to="/" className={getLinkClass('/')}>Home</Link>
          <Link to="/generate-ticket" className={getLinkClass('/generate-ticket')}>Generate Ticket</Link>
          <Link to="/verify-ticket" className={getLinkClass('/verify-ticket')}>Verify Ticket</Link>
          <Link to="/dashboard" className={getLinkClass('/dashboard')}>Dashboard</Link>
          <Link to="/login" className="btn btn-primary btn-sm ml-4">Login</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
