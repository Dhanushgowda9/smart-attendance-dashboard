import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const DashboardLayout = ({ role, title, children }) => {
  return (
    <div className="layout">
      <Sidebar role={role} />
      <div className="content">
        <Navbar title={title} />
        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
