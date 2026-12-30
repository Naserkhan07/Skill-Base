import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import BrandLogo from "../components/BrandLogo";

export default function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [isBlind, setIsBlind] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const isSignup = mode === "signup";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please fill in both email and password.");
      return;
    }

    if (isSignup && password.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }

    if (isSignup && (!agreeTerms || !agreePrivacy)) {
      setError("Please agree to both the Terms & Conditions and Privacy Policy to create an account.");
      return;
    }

    setBusy(true);
    try {
      if (isSignup) {
        const displayName = email.split("@")[0] || "User";
        await signUp(displayName, email, password);
      } else {
        await signIn(email, password);
      }
      navigate("/", { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to continue. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isSignup) {
      setError("Already have an account? Click LOGIN below to sign in.");
    } else {
      setError("Local account: If you forgot your password, please create a new account or reset your browser data.");
    }
  };

  return (
    <main className="auth-screen">
      <div className="auth-brand-wrap">
        <BrandLogo
          theme="light"
          size="lg"
          showTagline
          tagline="NEXT-GEN LEARNING"
          onClick={() => navigate("/")}
        />
      </div>

      {/* From Uiverse.io by ilkhoeri */}
      <div className="card">
        <input
          value=""
          className="blind-check"
          type="checkbox"
          id="blind-input"
          name="blindcheck"
          hidden
          checked={isBlind}
          onChange={(e) => setIsBlind(e.target.checked)}
        />

        <form className="form" onSubmit={handleSubmit}>
          <div className="title">{isSignup ? "SIGN UP" : "LOGIN"}</div>

          {error && (
            <div className="card-auth-error" role="alert">
              {error}
            </div>
          )}

          <label className="label_input" htmlFor="email-input">
            Email
          </label>
          <input
            spellCheck="false"
            className="input"
            type="email"
            name="email"
            id="email-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />

          <div className="frg_pss">
            <label className="label_input" htmlFor="password-input">
              Password
            </label>
            <a href="#forgot" onClick={handleForgotPassword}>
              Forgot password?
            </a>
          </div>
          <div className="password-input-wrap">
            <input
              spellCheck="false"
              className="input password-input"
              type={isBlind ? "password" : "text"}
              name="password"
              id="password-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete={isSignup ? "new-password" : "current-password"}
            />
            <label
              htmlFor="blind-input"
              className="blind_input"
              title={isBlind ? "Show password" : "Hide password"}
            >
              <span className="hide">Hide</span>
              <span className="show">Show</span>
            </label>
          </div>

          {isSignup && (
            <div className="w-full my-2.5 space-y-2 text-left">
              {/* Terms and Conditions Checkbox */}
              <div className="checkbox-wrapper">
                <input
                  type="checkbox"
                  className="check"
                  id="check-terms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                />
                <label htmlFor="check-terms" className="label">
                  <svg width="45" height="45" viewBox="0 0 95 95">
                    <rect x="30" y="20" width="50" height="50" stroke="black" fill="none"></rect>
                    <g transform="translate(0,-952.36222)">
                        <path d="m 56,963 c -102,122 6,9 7,9 17,-5 -66,69 -38,52 122,-77 -7,14 18,4 29,-11 45,-43 23,-4" stroke="black" strokeWidth={3} fill="none" className="path1"></path>
                    </g>
                  </svg>
                  <span>
                    I agree to the{" "}
                    <a
                      href="/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold hover:text-green-600 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Terms and Conditions
                    </a>
                  </span>
                </label>
              </div>

              {/* Privacy Policy Checkbox */}
              <div className="checkbox-wrapper">
                <input
                  type="checkbox"
                  className="check"
                  id="check-privacy"
                  checked={agreePrivacy}
                  onChange={(e) => setAgreePrivacy(e.target.checked)}
                />
                <label htmlFor="check-privacy" className="label">
                  <svg width="45" height="45" viewBox="0 0 95 95">
                    <rect x="30" y="20" width="50" height="50" stroke="black" fill="none"></rect>
                    <g transform="translate(0,-952.36222)">
                        <path d="m 56,963 c -102,122 6,9 7,9 17,-5 -66,69 -38,52 122,-77 -7,14 18,4 29,-11 45,-43 23,-4" stroke="black" strokeWidth={3} fill="none" className="path1"></path>
                    </g>
                  </svg>
                  <span>
                    I agree to the{" "}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold hover:text-green-600 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Privacy Policy
                    </a>
                  </span>
                </label>
              </div>
            </div>
          )}

          <button
            className={`submit ${isSignup && (!agreeTerms || !agreePrivacy) ? "opacity-60 cursor-not-allowed" : ""}`}
            type="submit"
            disabled={busy || (isSignup && (!agreeTerms || !agreePrivacy))}
          >
            {busy ? "Please wait…" : isSignup ? "SIGN UP" : "LOGIN"}
          </button>
        </form>

        <label htmlFor="blind-input" className="auth-monkey-avatar" title="Toggle password visibility">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="35"
            height="35"
            viewBox="0 0 64 64"
            id="monkey"
          >
            <ellipse cx="53.7" cy="33" rx="8.3" ry="8.2" fill="#89664c"></ellipse>
            <ellipse cx="53.7" cy="33" rx="5.4" ry="5.4" fill="#ffc5d3"></ellipse>
            <ellipse cx="10.2" cy="33" rx="8.2" ry="8.2" fill="#89664c"></ellipse>
            <ellipse cx="10.2" cy="33" rx="5.4" ry="5.4" fill="#ffc5d3"></ellipse>
            <g fill="#89664c">
              <path
                d="m43.4 10.8c1.1-.6 1.9-.9 1.9-.9-3.2-1.1-6-1.8-8.5-2.1 1.3-1 2.1-1.3 2.1-1.3-20.4-2.9-30.1 9-30.1 19.5h46.4c-.7-7.4-4.8-12.4-11.8-15.2"
              ></path>
              <path
                d="m55.3 27.6c0-9.7-10.4-17.6-23.3-17.6s-23.3 7.9-23.3 17.6c0 2.3.6 4.4 1.6 6.4-1 2-1.6 4.2-1.6 6.4 0 9.7 10.4 17.6 23.3 17.6s23.3-7.9 23.3-17.6c0-2.3-.6-4.4-1.6-6.4 1-2 1.6-4.2 1.6-6.4"
              ></path>
            </g>
            <path
              d="m52 28.2c0-16.9-20-6.1-20-6.1s-20-10.8-20 6.1c0 4.7 2.9 9 7.5 11.7-1.3 1.7-2.1 3.6-2.1 5.7 0 6.1 6.6 11 14.7 11s14.7-4.9 14.7-11c0-2.1-.8-4-2.1-5.7 4.4-2.7 7.3-7 7.3-11.7"
              fill="#e0ac7e"
            ></path>
            <g fill="#3b302a" className="monkey-eye-nose">
              <path
                d="m35.1 38.7c0 1.1-.4 2.1-1 2.1-.6 0-1-.9-1-2.1 0-1.1.4-2.1 1-2.1.6.1 1 1 1 2.1"
              ></path>
              <path
                d="m30.9 38.7c0 1.1-.4 2.1-1 2.1-.6 0-1-.9-1-2.1 0-1.1.4-2.1 1-2.1.5.1 1 1 1 2.1"
              ></path>
              <ellipse
                cx="40.7"
                cy="31.7"
                rx="3.5"
                ry="4.5"
                className="monkey-eye-r"
              ></ellipse>
              <ellipse
                cx="23.3"
                cy="31.7"
                rx="3.5"
                ry="4.5"
                className="monkey-eye-l"
              ></ellipse>
            </g>
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="35"
            height="35"
            viewBox="0 0 64 64"
            id="monkey-hands"
          >
            <path
              fill="#89664C"
              d="M9.4,32.5L2.1,61.9H14c-1.6-7.7,4-21,4-21L9.4,32.5z"
            ></path>
            <path
              fill="#FFD6BB"
              d="M15.8,24.8c0,0,4.9-4.5,9.5-3.9c2.3,0.3-7.1,7.6-7.1,7.6s9.7-8.2,11.7-5.6c1.8,2.3-8.9,9.8-8.9,9.8
	s10-8.1,9.6-4.6c-0.3,3.8-7.9,12.8-12.5,13.8C11.5,43.2,6.3,39,9.8,24.4C11.6,17,13.3,25.2,15.8,24.8"
            ></path>
            <path
              fill="#89664C"
              d="M54.8,32.5l7.3,29.4H50.2c1.6-7.7-4-21-4-21L54.8,32.5z"
            ></path>
            <path
              fill="#FFD6BB"
              d="M48.4,24.8c0,0-4.9-4.5-9.5-3.9c-2.3,0.3,7.1,7.6,7.1,7.6s-9.7-8.2-11.7-5.6c-1.8,2.3,8.9,9.8,8.9,9.8
	s-10-8.1-9.7-4.6c0.4,3.8,8,12.8,12.6,13.8c6.6,1.3,11.8-2.9,8.3-17.5C52.6,17,50.9,25.2,48.4,24.8"
            ></path>
          </svg>
        </label>
      </div>

      <div className="auth-footer-nav">
        <span>{isSignup ? "Already have an account?" : "Don't have an account?"}</span>
        <button
          type="button"
          className="auth-switch-link"
          onClick={() => {
            setError("");
            navigate(isSignup ? "/login" : "/signup");
          }}
        >
          {isSignup ? "LOGIN" : "SIGN UP"}
        </button>
      </div>
    </main>
  );
}