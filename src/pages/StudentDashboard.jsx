import DashboardLayout from "../components/DashboardLayout";

const StudentDashboard = () => {
  const attendance = JSON.parse(localStorage.getItem("attendance")) || {};
  const currentStudent = localStorage.getItem("currentStudent");

  if (!currentStudent) {
    return (
      <DashboardLayout role="student" title="Student Dashboard">
        <p className="empty-text">Please login again.</p>
      </DashboardLayout>
    );
  }

  const status = attendance[currentStudent] || "Not Marked";

  return (
    <DashboardLayout role="student" title="Student Dashboard">
      <div className="page-title">
        Welcome, {currentStudent}
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h4>Attendance Status</h4>
          <p>{status}</p>
        </div>

        <div className="dashboard-card">
          <h4>Eligibility</h4>
          <p>{status === "Present" ? "Eligible" : "Pending"}</p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
