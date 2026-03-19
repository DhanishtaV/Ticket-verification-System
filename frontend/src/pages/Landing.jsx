import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="flex-center main-content page-container pt-20">
      <div className="hero-card glass-card hover-lift slide-up fade-in text-center p-8 md:p-12 max-w-4xl mx-auto">
        <div className="hero-title gradient-text mb-6 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Secure Event Ticket Verification
        </div>
        <p className="subtitle mb-8 text-muted text-lg md:text-xl px-4 opacity-90">
          Blockchain based fraud-proof ticket system with QR fingerprinting and real-time ledger
        </p>
        <Link to="/login" className="btn btn-primary btn-sm hover-lift shadow-lg transform transition-all duration-300">
          <span>Get Started</span>
          <span className="ml-2">→</span>
        </Link>
      </div>
    </div>
  );
}
