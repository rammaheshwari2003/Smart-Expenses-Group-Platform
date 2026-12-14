
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, UserCircle, LogOut } from "lucide-react";

function Sidebar() {
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
      isActive
        ? "bg-blue-600 text-white shadow-md"
        : "text-slate-600 hover:bg-blue-100 hover:text-blue-700"
    }`;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <aside className="fixed left-0 top-16 w-16 sm:w-64 bg-white border-r min-h-[calc(100vh-64px)] h-[calc(100vh-64px)] p-2 sm:p-4 overflow-y-auto">

      <p className="hidden sm:block text-blue-400 text-xs font-bold mb-5 px-3 tracking-widest">MENU</p>

      <div className="space-y-2">

        <NavLink to="/dashboard" className={linkClass}>
          <LayoutDashboard size={20} />
          <span className="hidden sm:inline font-medium">Dashboard</span>
        </NavLink>

        <NavLink to="/all-groups" className={linkClass}>
          <Users size={20} />
          <span className="hidden sm:inline font-medium">My Groups</span>
        </NavLink>

        <NavLink to="/profile" className={linkClass}>
          <UserCircle size={20} />
          <span className="hidden sm:inline font-medium">Profile</span>
        </NavLink>

        <button
          onClick={handleLogout}
          className="flex items-center justify-center sm:justify-start gap-3 p-3 w-full text-red-500 hover:bg-red-50 hover:text-red-700 rounded-lg transition-all"
        >
          <LogOut size={20} />
          <span className="hidden sm:inline font-medium">Logout</span>
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;
