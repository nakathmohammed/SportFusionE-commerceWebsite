import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
}

type AccountMode = "signin" | "create" | "forgot";

export default function AccountPanel({ open, onClose }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState<AccountMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!email.trim() || !email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    if (mode !== "forgot" && password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setError("Account services are not connected yet. Authentication backend integration is required.");
    }, 500);
  };

  const setAccountMode = (nextMode: AccountMode) => {
    setMode(nextMode);
    setError("");
  };

  return (
    <div className="sf-panel-layer sf-account-layer" role="presentation" onMouseDown={onClose}>
      <section
        className={`sf-account-panel${expanded ? " is-expanded" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="sf-panel-header">
          <div>
            <p className="sf-panel-eyebrow">SPORTFUSION MEMBER</p>
            <h2 id="account-title">
              {mode === "signin" ? "YOUR ACCOUNT" : mode === "create" ? "CREATE ACCOUNT" : "RESET PASSWORD"}
            </h2>
          </div>
          <div className="sf-panel-controls">
            <button
              className="sf-icon-button"
              onClick={() => setExpanded((value) => !value)}
              aria-label={expanded ? "Restore account popup" : "Expand account popup"}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {expanded ? <path d="M8 3v5H3M16 21v-5h5M3 8l6-6M21 16l-6 6" /> : <path d="M8 3H3v5M16 21h5v-5M3 3l6 6M21 21l-6-6" />}
              </svg>
            </button>
            <button className="sf-icon-button" onClick={onClose} aria-label="Close account">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        <div className="sf-account-body">
          <div className="sf-account-intro">
            <h3>{mode === "signin" ? "WELCOME BACK" : mode === "create" ? "JOIN THE FUSION" : "RECOVER ACCESS"}</h3>
            <p>
              {mode === "signin"
                ? "Sign in to manage saved gear, addresses, order tracking and account settings."
                : mode === "create"
                ? "Create an account to keep your wishlist and checkout details together."
                : "Enter your email to request a password-reset link."}
            </p>
          </div>

          <form className="sf-account-form" onSubmit={submit} noValidate>
            <label>
              Email address
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
              />
            </label>
            {mode !== "forgot" && (
              <label>
                Password
                <input
                  type="password"
                  autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 8 characters"
                />
              </label>
            )}
            {error && <p className="sf-form-error" role="alert">{error}</p>}
            <button className="sf-primary-button" type="submit" disabled={loading}>
              {loading ? "Checking service…" : mode === "signin" ? "Sign In" : mode === "create" ? "Create Account" : "Send Reset Link"}
            </button>
          </form>

          <div className="sf-account-links">
            {mode === "signin" ? (
              <>
                <button onClick={() => setAccountMode("forgot")}>Forgot password?</button>
                <button onClick={() => setAccountMode("create")}>Create an account</button>
              </>
            ) : (
              <button onClick={() => setAccountMode("signin")}>Return to sign in</button>
            )}
            <button onClick={onClose}>Continue shopping as guest</button>
          </div>

          <p className="sf-integration-note">
            Account authentication, orders and saved addresses require a backend service that is not currently configured in this project.
          </p>
        </div>
      </section>
    </div>
  );
}
