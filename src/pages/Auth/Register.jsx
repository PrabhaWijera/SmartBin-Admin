import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../services/authService";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const res = await registerUser(username, email, password);
    if (res.success) {
      setMessage("✅ Registered successfully, you can login now.");
      setTimeout(() => navigate("/"), 1500);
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
          <h3 className="text-success fw-bold mb-4 text-center">Register</h3>
          <form onSubmit={handleRegister}>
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
                type="email" 
                className="form-control form-control-lg" 
                placeholder="Email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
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
            <button className="btn btn-success btn-lg w-100 shadow">Register</button>
          </form>
          {message && <p className="text-center mt-3">{message}</p>}
          <div className="text-center mt-4">
            <small>Already have an account? <Link to="/" className="text-success fw-bold">Login</Link></small>
          </div>
        </div>
      </div>
    </div>
  );
}
