import { Link } from "react-router-dom";
import { Bell } from "lucide-react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-white border-b flex items-center justify-between px-6 z-50">

      <Link to="/dashboard" className="text-xl font-bold text-blue-600">Smart Expense</Link>

      <button className="relative p-2 rounded-full text-gray-600 hover:bg-blue-50 hover:text-blue-600">
        <Bell size={22} />

        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>

    </nav>
  );
}

export default Navbar;
