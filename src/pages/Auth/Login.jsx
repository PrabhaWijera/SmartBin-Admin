import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../../services/authService";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await loginUser(username, password);
    if (res.success) {
      localStorage.setItem("token", res.token);
      navigate("/dashboard");
    } else {
      setMessage(res.error);
    }
  };

  return (
    <div className="vh-100 d-flex">
      {/* Left Side - Background Image */}
      <div className="d-none d-md-flex col-md-6 bg-success text-white justify-content-center align-items-center flex-column" style={{ backgroundImage: "url('/src/assets/logo.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
       
      </div>

      {/* Right Side - Form */}
      <div className="col-12 col-md-6 d-flex justify-content-center align-items-center bg-light">
        <div className="card shadow-lg p-5 rounded-4 w-75">
          <h3 className="text-success fw-bold mb-4 text-center">Login</h3>
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <input 
                type="text" 
                className="form-control form-control-lg" 
                placeholder="Username" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                required 
              />
            </div>
            <div className="mb-3">
              <input 
                type="password" 
                className="form-control form-control-lg" 
                placeholder="Password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>
            <button className="btn btn-success btn-lg w-100 shadow">Login</button>
          </form>
          {message && <p className="text-danger text-center mt-3">{message}</p>}
          <div className="text-center mt-4">
            <small>Don't have an account? <Link to="/register" className="text-success fw-bold">Register</Link></small>
          </div>
        </div>
      </div>
    </div>
  );
}
