import { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";

const FacultyDashboard = () => {
  const students = JSON.parse(localStorage.getItem("students")) || [];
  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem("attendance");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(attendance));
  }, [attendance]);

  const markAttendance = (name, status) => {
    setAttendance({ ...attendance, [name]: status });
  };

  return (
    <DashboardLayout role="faculty" title="Faculty Dashboard">
      <h2 className="page-title">Mark Attendance</h2>

      <div className="content-box">
        {students.length === 0 ? (
          <p className="empty-text">No students found.</p>
        ) : (
          students.map((s, i) => (
            <div key={i} className="attendance-row">
              <span>{s}</span>

              <button
                className="btn btn-present"
                onClick={() => markAttendance(s, "Present")}
              >
                Present
              </button>

              <button
                className="btn btn-absent"
                onClick={() => markAttendance(s, "Absent")}
              >
                Absent
              </button>

              <span className={`badge ${attendance[s]?.toLowerCase()}`}>
                {attendance[s] || "—"}
              </span>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
};

export default FacultyDashboard;
