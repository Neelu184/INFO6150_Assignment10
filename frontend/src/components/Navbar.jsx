import { NavLink, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/authSlice";
import { getHomePath } from "../utils/roles";

const employeeLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/jobs", label: "Jobs" },
  { to: "/companies", label: "Companies" },
  { to: "/contact", label: "Contact" },
];

const adminLinks = [
  { to: "/employees", label: "Employees" },
  { to: "/add-job", label: "Add Job" },
];

function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  // Not logged in: no page links, only the Login button
  const navLinks = !user
    ? []
    : user.type === "admin"
    ? adminLinks
    : employeeLinks;

  return (
    <nav className="navbar">
      <Link to={user ? getHomePath(user.type) : "/login"} className="navbar-brand">
        Career<span>Connect.</span>
      </Link>

      <div className="navbar-links">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className="navbar-auth">
        {user ? (
          <>
            <span className="navbar-welcome">Welcome, {user.fullName}</span>
            <button className="navbar-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="navbar-login">
            Login <span>→</span>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;