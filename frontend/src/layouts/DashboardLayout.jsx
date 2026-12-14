import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
    <div className="flex">
        <Sidebar />

    <main className="ml-16 sm:ml-64 flex-1 min-w-0 p-4 mt-8"><Outlet /></main>
      </div>
    </div>
  );
}

export default DashboardLayout;
