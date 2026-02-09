import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();
  const students = JSON.parse(localStorage.getItem("students")) || [];
  const [selectedStudent, setSelectedStudent] = useState("");

  const studentLogin = () => {
    if (!selectedStudent) {
      alert("Please select your name");
      return;
    }
    localStorage.setItem("currentStudent", selectedStudent);
    navigate("/student");
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1 className="login-title">Smart Attendance System</h1>
        <p className="login-subtitle">
          Choose your role to continue
        </p>

        <div className="login-section">
          <button
            className="role-btn admin"
            onClick={() => navigate("/admin")}
          >
            Admin Login
          </button>

          <button
            className="role-btn faculty"
            onClick={() => navigate("/faculty")}
          >
            Faculty Login
          </button>
        </div>

        <div className="divider">Student Access</div>

        <select
          className="student-select"
          value={selectedStudent}
          onChange={(e) => setSelectedStudent(e.target.value)}
        >
          <option value="">Select your name</option>
          {students.map((s, i) => (
            <option key={i} value={s}>
              {s}
            </option>
          ))}
        </select>

        <button className="role-btn student" onClick={studentLogin}>
          Student Login
        </button>

        <p className="login-footer">
          © 2026 Smart Attendance Dashboard
        </p>
      </div>
    </div>
  );
};

export default Login;
