
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "./services/api";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin@fundora.ai");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();

    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const data = await adminLogin(email.trim(), password);

      if (!data.success || !data.token) {
        throw new Error(data.message || "Login failed.");
      }

      // Keep the short-lived admin token for this browser session.
      sessionStorage.setItem("fundoraAdminToken", data.token);
      sessionStorage.setItem(
        "fundoraAdminEmail",
        data.admin.email
      );

      navigate("/admin/dashboard");

    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">

      <div className="admin-orb admin-orb-one"></div>
      <div className="admin-orb admin-orb-two"></div>
      <div className="admin-grid-background"></div>

      <div className="admin-login-layout">

        {/* BRAND SIDE */}

        <section className="admin-brand-panel">

          <div className="admin-brand">
            <div className="admin-brand-symbol">
              <span>F</span>
            </div>

            <div>
              <h2>FUNDORA<span>AI</span></h2>
              <p>INTELLIGENT FUNDING DISCOVERY</p>
            </div>
          </div>

          <div className="admin-visual">
            <div className="admin-visual-ring ring-one"></div>
            <div className="admin-visual-ring ring-two"></div>
            <div className="admin-visual-ring ring-three"></div>

            <div className="admin-core">
              <span>✦</span>
            </div>

            <div className="admin-node node-one"></div>
            <div className="admin-node node-two"></div>
            <div className="admin-node node-three"></div>
            <div className="admin-node node-four"></div>
          </div>

          <div className="admin-brand-message">
            <span className="admin-overline">
              FUNDING INTELLIGENCE SYSTEM
            </span>

            <h1>
              Empowering the
              <span> next generation</span>
              of startups.
            </h1>

            <p>
              Manage funding intelligence, review opportunities
              and maintain trusted information for India's
              startup ecosystem.
            </p>
          </div>

          <div className="admin-brand-footer">
            <span>SECURE ADMINISTRATOR ACCESS</span>
            <span>POWERED BY IBM GRANITE</span>
          </div>

        </section>

        {/* LOGIN PANEL */}

        <section className="admin-form-section">

          <div className="admin-login-card">

            <div className="admin-card-icon">
              <span>◈</span>
            </div>

            <span className="admin-overline">
              RESTRICTED ACCESS
            </span>

            <h2>Welcome back.</h2>

            <p className="admin-login-subtitle">
              Sign in to access the Fundora AI control centre.
            </p>

            <form onSubmit={handleLogin}>

              <div className="admin-input-group">
                <label htmlFor="admin-email">
                  Administrator Email
                </label>

                <div className="admin-input-wrapper">
                  <span className="admin-input-icon">✉</span>

                  <input
                    id="admin-email"
                    type="email"
                    placeholder="Enter administrator email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div className="admin-input-group">
                <label htmlFor="admin-password">
                  Password
                </label>

                <div className="admin-input-wrapper">
                  <span className="admin-input-icon">⌑</span>

                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="admin-password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {error && (
                <div className="admin-login-error">
                  {error}
                </div>
              )}

              <button
                className="admin-login-button"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="admin-button-spinner"></span>
                    Authenticating...
                  </>
                ) : (
                  <>
                    Access Control Centre
                    <span>→</span>
                  </>
                )}
              </button>

            </form>

            <div className="admin-security-note">
              <span>◈</span>
              Protected administrator authentication
            </div>

          </div>

          <div className="admin-bottom-note">
            <span>© 2026 FUNDORA AI</span>
            <span>SECURE ACCESS PORTAL</span>
          </div>

        </section>

      </div>
    </main>
  );
}

export default AdminLogin;
