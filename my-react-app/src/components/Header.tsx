import { useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();

  const pageNames: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/leads": "Leads Management",
    "/customers": "Customers",
    "/opportunities": "Opportunities",
    "/activities": "Activities",
    "/reports": "Reports"
  };

  const currentPage =
    pageNames[location.pathname] || "Pocket People CRM";
  return (
    <header className="header">
      <div>
        <h2>{currentPage}</h2>
        <p>Manage your business relationships efficiently.</p>
      </div>

      <div className="profile">
        <div className="avatar">E</div>

        <div>
          <strong>Employee</strong>
          <p>Sales Team</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
