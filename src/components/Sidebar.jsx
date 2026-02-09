import { Link } from "react-router-dom";

const Sidebar = ({ role }) => {
  return (
    <div className="sidebar">
      <h3>{role.toUpperCase()}</h3>
      <Link to={`/${role}`}>Dashboard</Link>
      <Link to="/">Logout</Link>
    </div>
  );
};

export default Sidebar;
