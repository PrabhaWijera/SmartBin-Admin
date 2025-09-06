import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Classifier from "./pages/Classifier/Classifier";
import UserManual from "./pages/UserManual";
import Limitations from "./pages/Limitations";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/theme.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/classifier" 
          element={
            <ProtectedRoute>
              <Classifier />
            </ProtectedRoute>
          } 
        />

         <Route 
          path="/user_manual" 
          element={
            <ProtectedRoute>
              <UserManual/>
            </ProtectedRoute>
          } 
        />

        
         <Route 
          path="/limits" 
          element={
            <ProtectedRoute>
              <Limitations/>
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
