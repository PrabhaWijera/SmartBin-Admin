import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success px-3">
      <Link className="navbar-brand fw-bold" to="/dashboard">
        🌿 SMARTBIN
      </Link>
      <div className="collapse navbar-collapse">
        {token && (
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">Dashboard</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/classifier">Classifier</Link>
            </li>
             <li className="nav-item">
              <Link className="nav-link" to="/user_manual">User-Manual</Link>
            </li>
             <li className="nav-item">
              <Link className="nav-link" to="/limits">System Limits</Link>
            </li>
            <li className="nav-item">
              <button className="btn btn-warning ms-2" onClick={logout}>
                Logout
              </button>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
}
