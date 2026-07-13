import React from "react";

const FONT_STACK =
  "'Inter', 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const styles = {
  authPage: {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    overflow: "hidden",
    fontFamily: FONT_STACK,
    color: "#111827",
    background: "linear-gradient(135deg, #F8FAFC 0%, #EEF4FF 100%)",
  },
  left: {
    position: "relative",
    flex: "0 0 55%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    overflow: "hidden",
    padding: "64px 56px",
    background:
      "linear-gradient(160deg, #5f2c82 0%, #5f2c82 45%, #7e3288 100%)",
    color: "#F8FAFC",
  },
  right: {
    position: "relative",
    flex: "1 1 45%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  brandRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 40,
  },
  trophyBadge: {
    fontSize: 26,
    lineHeight: 1,
  },
  brandName: {
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: 0.2,
  },
  leftHeadline: {
    margin: 0,
    fontSize: 34,
    fontWeight: 700,
    lineHeight: 1.2,
    maxWidth: 420,
  },
  leftDescription: {
    marginTop: 16,
    marginBottom: 0,
    fontSize: 16,
    lineHeight: 1.6,
    color: "rgba(248, 250, 252, 0.78)",
    maxWidth: 420,
  },
  featureList: {
    listStyle: "none",
    margin: "32px 0 0",
    padding: 0,
    display: "grid",
    gap: 14,
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontSize: 14,
    fontWeight: 500,
    color: "rgba(248, 250, 252, 0.92)",
  },
  cardLogoRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 24,
    justifyContent: "center"
  },
  cardLogoBadge: {
    fontSize: 22,
    lineHeight: 1,
  },
  cardLogoText: {
    fontSize: 15,
    fontWeight: 700,
    color: "#111827",
  },
  authTitle: {
    margin: 0,
    fontSize: 34,
    fontWeight: 700,
    lineHeight: 1.2,
    color: "#111827",
  },
  authSubtitle: {
    marginTop: 10,
    marginBottom: 0,
    color: "#6B7280",
    fontSize: 16,
    lineHeight: 1.6,
  },
  authForm: {
    display: "grid",
    gap: 18,
    marginTop: 28,
  },
  authField: {
    display: "grid",
    gap: 7,
  },
  authLabel: {
    fontSize: 14,
    fontWeight: 600,
    color: "#334155",
  },
  inputIcon: {
    flexShrink: 0,
    marginLeft: 16,
    color: "#9CA3AF",
  },
  authInput: {
    flex: 1,
    height: "100%",
    minWidth: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    padding: "0 16px 0 10px",
    color: "#111827",
    fontSize: 15,
    fontFamily: FONT_STACK,
  },
  authActions: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginTop: 8,
  },
  authErrorBox: {
    padding: "12px 14px",
    borderRadius: 10,
    background: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#b91c1c",
    fontSize: 13,
    lineHeight: 1.5,
  },
};

function UserIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c1.4-3.6 4.4-5.5 7.5-5.5s6.1 1.9 7.5 5.5" />
    </svg>
  );
}

function LockIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="5" y="10.5" width="14" height="9" rx="2.5" />
      <path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="rgba(255,255,255,0.14)" />
      <path
        d="M6 10.2l2.4 2.4L14 7"
        fill="none"
        stroke="#BFDBFE"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrophyIllustration() {
  return (
    <svg
      className="sgauth-illustration"
      viewBox="0 0 240 200"
      width="100%"
      style={{ height: "auto", display: "block" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="sgauth-trophy-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="100" r="90" fill="rgba(255,255,255,0.05)" />
      <circle cx="120" cy="100" r="62" fill="rgba(255,255,255,0.05)" />
      <g transform="translate(80,40)">
        <path
          d="M8 8h64v18a32 32 0 0 1-64 0V8z"
          fill="url(#sgauth-trophy-grad)"
        />
        <path
          d="M8 14H-6a14 14 0 0 0 14 20"
          fill="none"
          stroke="url(#sgauth-trophy-grad)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M72 14h14a14 14 0 0 1-14 20"
          fill="none"
          stroke="url(#sgauth-trophy-grad)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="34" y="56" width="12" height="20" fill="url(#sgauth-trophy-grad)" />
        <rect x="20" y="76" width="40" height="10" rx="3" fill="url(#sgauth-trophy-grad)" />
        <rect x="14" y="86" width="52" height="8" rx="3" fill="rgba(255,255,255,0.35)" />
      </g>
    </svg>
  );
}

const FEATURES = [
  "Secure Authentication",
  "Fast Evaluation",
  // "Real-time Dashboard",
  // "Role-based Access",
];

export default function LoginPanel({
  username,
  password,
  onUsernameChange,
  onPasswordChange,
  onSubmit,
  loading,
  error,
}) {
  return (
    <div style={styles.authPage} className="sgauth-page">
      <style>{`
        .sgauth-blob {
          position: absolute;
          border-radius: 999px;
          filter: blur(70px);
          pointer-events: none;
        }
        .sgauth-blob-1 {
          width: 320px;
          height: 320px;
          top: -80px;
          right: -60px;
          background: rgba(37, 99, 235, 0.14);
        }
        .sgauth-blob-2 {
          width: 260px;
          height: 260px;
          bottom: -70px;
          right: 20%;
          background: rgba(96, 165, 250, 0.14);
        }
        .sgauth-card {
          animation: sgauth-fade-in 0.5s ease both;
        }
        @keyframes sgauth-fade-in {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .sgauth-input-wrap {
          display: flex;
          align-items: center;
          height: 50px;
          border-radius: 10px;
          border: 1px solid #E5E7EB;
          background: #ffffff;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .sgauth-input-wrap:hover {
          border-color: #CBD5E1;
        }
        .sgauth-input-wrap:focus-within {
          border-color: #7e3288;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
        }
        .sgauth-input-wrap:focus-within .sgauth-input-icon {
          color: #7e3288;
        }
        .sgauth-button {
          transition: transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
        }
        .sgauth-button:hover:not(:disabled) {
          background: #7e3288;
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(29, 78, 216, 0.32);
        }
        .sgauth-button:active:not(:disabled) {
          transform: translateY(0);
        }
        .sgauth-button:focus-visible,
        .sgauth-input:focus-visible {
          outline: 2px solid #7e3288;
          outline-offset: 2px;
        }
        .sgauth-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        @media (max-width: 1024px) {
          .sgauth-illustration-wrap {
            max-width: 200px;
          }
          .sgauth-left {
            padding: 48px 40px !important;
          }
        }
        @media (max-width: 860px) {
          .sgauth-page {
            flex-direction: column;
          }
          .sgauth-left {
            order: 2;
            flex: none !important;
            padding: 40px 32px !important;
          }
          .sgauth-right {
            order: 1;
            flex: none !important;
            padding: 40px 20px 16px !important;
          }
          .sgauth-illustration-wrap {
            display: none;
          }
          .sgauth-feature-list {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .sgauth-headline {
            font-size: 26px !important;
          }
          .sgauth-title {
            font-size: 26px !important;
          }
          .sgauth-card {
            padding: 28px !important;
          }
        }
      `}</style>

      <div style={styles.left} className="sgauth-left">
        <div style={styles.brandRow}>
          <img src="https://dashboard.shikshagraha.org/assets/icons/shikshagraha_footer_logo.svg"></img>
        </div>
        <h2 style={styles.leftHeadline} className="sgauth-headline">
          Recognizing Excellence
        </h2>
        <p style={styles.leftDescription}>
          Manage nominations, evaluations, reviewers and award workflows.
        </p>

        <ul style={styles.featureList} className="sgauth-feature-list">
          {FEATURES.map((feature) => (
            <li key={feature} style={styles.featureItem}>
              <CheckIcon />
              {feature}
            </li>
          ))}
        </ul>

        <div
          className="sgauth-illustration-wrap"
          style={{ marginTop: 40, maxWidth: 260 }}
          aria-hidden="true"
        >
          <TrophyIllustration />
        </div>
      </div>

      <div style={styles.right} className="sgauth-right">
        <div
          className="sgauth-blob sgauth-blob-1"
          aria-hidden="true"
        />
        <div
          className="sgauth-blob sgauth-blob-2"
          aria-hidden="true"
        />

        <div
          className="sgauth-card"
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 440,
            background: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(10px)",
            border: "1px solid #E5E7EB",
            borderRadius: 20,
            padding: 40,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.08)",
          }}
        >
          <div style={styles.cardLogoRow}>
          <img src="https://dashboard.shikshagraha.org/assets/icons/main_logo.svg"></img>
            {/* <span style={styles.cardLogoText}>SG Awards</span> */}
          </div>

          <h1 style={styles.authTitle} className="sgauth-title">
            Welcome Back
          </h1>
          <p style={styles.authSubtitle}>Sign in to continue to your dashboard.</p>

          <form style={styles.authForm} onSubmit={onSubmit} noValidate>
            <div style={styles.authField}>
              <label style={styles.authLabel} htmlFor="auth-username">
                Username
              </label>
              <div className="sgauth-input-wrap">
                <UserIcon
                  className="sgauth-input-icon"
                  style={styles.inputIcon}
                />
                <input
                  id="auth-username"
                  className="sgauth-input"
                  style={styles.authInput}
                  type="text"
                  value={username}
                  onChange={(event) => onUsernameChange(event.target.value)}
                  autoComplete="username"
                  autoFocus
                  required
                  disabled={loading}
                  aria-invalid={Boolean(error)}
                />
              </div>
            </div>

            <div style={styles.authField}>
              <label style={styles.authLabel} htmlFor="auth-password">
                Password
              </label>
              <div className="sgauth-input-wrap">
                <LockIcon
                  className="sgauth-input-icon"
                  style={styles.inputIcon}
                />
                <input
                  id="auth-password"
                  className="sgauth-input"
                  style={styles.authInput}
                  type="password"
                  value={password}
                  onChange={(event) => onPasswordChange(event.target.value)}
                  autoComplete="current-password"
                  required
                  disabled={loading}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "auth-error" : undefined}
                />
              </div>
            </div>

            {error && (
              <div id="auth-error" role="alert" style={styles.authErrorBox}>
                {error}
              </div>
            )}

            <div style={styles.authActions}>
              <button
                type="submit"
                className="sgauth-button"
                style={{
                  width: "100%",
                  height: 50,
                  borderRadius: 10,
                  border: "1px solid #1D4ED8",
                  background: "#2563EB",
                  color: "#fff",
                  fontSize: 16,
                  fontWeight: 600,
                  fontFamily: FONT_STACK,
                  cursor: "pointer",
                  boxShadow: "0 8px 20px rgba(37, 99, 235, 0.25)",
                }}
                disabled={loading}
              >
                {loading ? "Signing in..." : "Login"}
              </button>
            </div>
          </form>

          {/* <p style={{ ...styles.authHint, marginTop: 16, marginBottom: 0 }}>
            Admin credentials are configured in the backend.
          </p> */}
        </div>
      </div>
    </div>
  );
}
