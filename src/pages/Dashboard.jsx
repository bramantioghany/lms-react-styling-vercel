import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import ProfileCard from "../components/ProfileCard";

import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 md:flex">

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onLogout={handleLogout}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 md:p-8">

        {/* Dashboard Header */}
        <DashboardHeader
          user={user}
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {/* Welcome Section
        <div className="mt-6">
          <p className="text-sm font-semibold text-blue-600">
            Employee Learning Portal
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Welcome, {user?.firstName || user?.username || "User"}!
          </h1>

          <p className="mt-2 text-slate-600">
            Welcome to your SkillHub Dashboard.
          </p>
        </div> */}

        {/* Profile Card */}
        <div className="mt-6">
          <ProfileCard user={user} />
        </div>

        {/* Dashboard Statistics */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">

          {/* Ongoing Courses */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-slate-500">
              Ongoing Courses
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              4
            </h2>
          </div>

          {/* Completed Courses */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-slate-500">
              Completed Courses
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              2
            </h2>
          </div>

          {/* Pending Assignments */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-slate-500">
              Pending Assignments
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              2
            </h2>
          </div>

        </div>

        {/* Logout Button */}
        <div className="mt-10">
          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-500 px-5 py-2 font-medium text-white hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

      </main>
    </div>
  );
}
