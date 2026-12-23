import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        Pocket People
        <span>CRM</span>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav>
        <NavLink to="/dashboard" className="menu-item active">
          Dashboard
        </NavLink>

        <NavLink to="/leads" className="menu-item">
          Leads
        </NavLink>

        <NavLink to="/customers" className="menu-item">
          Customers
        </NavLink>

        <NavLink to ="/opportunities" className="menu-item">
          Opportunities
        </NavLink>

        <NavLink to ="/activities" className="menu-item">
          Activities
        </NavLink>

        <NavLink to ="/reports" className="menu-item">
          Reports
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <p>Logged in as</p>
        <strong>Employee</strong>
      </div>
    </aside>
  );
}

export default Sidebar;
