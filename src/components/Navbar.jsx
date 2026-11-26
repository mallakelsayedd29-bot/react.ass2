import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Avatar from "./Avatar";

export default function Navbar() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const linkClass = ({ isActive }) =>
    `text-sm font-medium ${isActive ? "text-brand-600" : "text-slate-600 hover:text-brand-600"}`;

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-brand-600">
          Linked Posts
        </Link>

        {token ? (
          <div className="flex items-center gap-4">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/profile" className={linkClass}>
              <span className="flex items-center gap-2">
                <Avatar user={user} size={28} />
                <span className="hidden sm:inline">Profile</span>
              </span>
            </NavLink>
            <button onClick={handleLogout} className="text-sm font-medium text-red-600 hover:underline">
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <NavLink to="/login" className={linkClass}>
              Login
            </NavLink>
            <NavLink to="/signup" className={linkClass}>
              Sign up
            </NavLink>
          </div>
        )}
      </nav>
    </header>
  );
}
