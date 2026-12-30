import { NavLink } from "react-router-dom";
import Avatar from "./Avatar";
import { useAuth } from "./AuthContext";
import BrandLogo from "../components/BrandLogo";

export default function AccountShell({
  active,
  children,
}: {
  active: "leaderboard" | "profile";
  children: React.ReactNode;
}) {
  const { user, signOut } = useAuth();

  return (
    <div className="account-shell">
      <header className="account-shell-header">
        <div className="account-shell-inner">
          <NavLink to="/" className="account-shell-brand" aria-label="Return to SkillBase home">
            <BrandLogo theme="dark" size="md" />
          </NavLink>
          <nav className="account-shell-nav" aria-label="Account pages">
            <NavLink to="/" end className={({ isActive }) => (isActive ? "account-shell-link is-active" : "account-shell-link")}>
              Home
            </NavLink>
            <NavLink to="/leaderboard" className={({ isActive }) => (active === "leaderboard" && isActive ? "account-shell-link is-active" : "account-shell-link")}>
              Leaderboard
            </NavLink>
            <NavLink to="/profile" className={({ isActive }) => (active === "profile" && isActive ? "account-shell-link is-active" : "account-shell-link")}>
              Profile
            </NavLink>
          </nav>
          <div className="account-shell-account">
            {user ? (
              <>
                <NavLink to="/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                  <Avatar name={user.displayName} avatar={user.avatar} size="sm" />
                  <div className="flex flex-col text-left">
                    <span className="account-shell-name leading-tight">{user.displayName}</span>
                    {user.username && <span className="text-[10px] text-slate-400 font-semibold">@{user.username}</span>}
                  </div>
                </NavLink>
                <button type="button" className="account-nav-button" onClick={signOut}>Sign out</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="account-nav-button">Sign in</NavLink>
                <NavLink to="/signup" className="account-nav-button account-signup-link">Create account</NavLink>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="account-shell-main">{children}</main>
    </div>
  );
}
