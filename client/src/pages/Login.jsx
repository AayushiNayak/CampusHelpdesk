
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Headset, Mail, Lock, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      await login(email.trim(), password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Login failed. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <div className="auth-logo"><Headset size={24} /></div>
        <div>
          <strong>CampusHelp</strong>
          <span>SUPPORT CENTER</span>
        </div>
      </div>

      <div className="auth-layout">
        <section className="auth-intro">
          <span className="auth-tag">CAMPUS SUPPORT, SIMPLIFIED</span>
          <h1>We're here to help you get back on track.</h1>
          <p>
            Submit requests, follow their progress and stay connected
            with your campus support team — all in one place.
          </p>

          <div className="auth-feature">
            <span>✓</span>
            Easy ticket management
          </div>
          <div className="auth-feature">
            <span>✓</span>
            Real-time status tracking
          </div>
          <div className="auth-feature">
            <span>✓</span>
            Centralized campus support
          </div>
        </section>

        <section className="auth-card">
          <div className="auth-card-heading">
            <h2>Welcome back</h2>
            <p>Sign in to your CampusHelpdesk account.</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <label htmlFor="login-password">Password</label>
            <div className="auth-input-wrap">
              <Lock size={18} />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <div className="auth-switch">
            Don't have an account? <Link to="/register">Create account</Link>
          </div>

          <div className="auth-security">
            Your campus support account is protected.
          </div>
        </section>
      </div>

      <footer className="auth-footer">
        © {new Date().getFullYear()} CampusHelpdesk. All rights reserved.
      </footer>
    </div>
  );
}
