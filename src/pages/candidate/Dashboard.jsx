import { Link, Outlet } from "react-router-dom";

const CandidateDashboard = () => {
  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      
      {/* Navbar */}
      <div className="sticky top-0 z-10 backdrop-blur-xl bg-white/10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-wide">
            Campus<span className="text-blue-400">X</span>
          </h1>

          <div className="flex gap-6 items-center text-sm">
            <Link to="/candidate/profile" className="hover:text-blue-400 transition">
              Profile
            </Link>
            <Link to="/candidate/jobs" className="hover:text-blue-400 transition">
              Jobs
            </Link>
            <Link to="/candidate/applications" className="hover:text-blue-400 transition">
  Applications
</Link>

            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg bg-red-500/80 hover:bg-red-500 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <Outlet />
      </div>
    </div>
  );
};

export default CandidateDashboard;
