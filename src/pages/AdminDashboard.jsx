import { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";

const AdminDashboard = () => {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = () => {
    if (!name.trim()) return;
    setStudents([...students, name.trim()]);
    setName("");
  };

  return (
    <DashboardLayout role="admin" title="Admin Dashboard">
      <h2 className="page-title">Overview</h2>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h4>Total Students</h4>
          <p>{students.length}</p>
        </div>
      </div>

      <div className="content-box">
        <h3>Add Student</h3>

        <div className="form-row">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Student name"
          />
          <button onClick={addStudent}>Add</button>
        </div>

        {students.length === 0 ? (
          <p className="empty-text">No students added yet.</p>
        ) : (
          <ul className="list">
            {students.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
