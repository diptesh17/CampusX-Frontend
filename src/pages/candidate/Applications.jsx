import { useEffect, useState } from "react";
import api from "../../api/axios.js";

const Applications = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      const res = await api.get("/applications/my");
      setApplications(res.data);
    };
    fetchApplications();
  }, []);

  const statusStyle = (status) => {
  if (status === "SELECTED")
    return "bg-green-500/20 text-green-300 ring-1 ring-green-500/30";
  if (status === "REJECTED")
    return "bg-red-500/20 text-red-300 ring-1 ring-red-500/30";
  if (status === "SCREENED")
    return "bg-yellow-500/20 text-yellow-300 ring-1 ring-yellow-500/30";
  return "bg-blue-500/20 text-blue-300 ring-1 ring-blue-500/30";
};

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold">My Applications</h2>
        <p className="text-sm text-white/70 mt-1">
          Track your application progress
        </p>
      </div>

      {applications.length === 0 && (
        <div className="bg-white/10 border border-white/20 rounded-2xl p-12 text-center">
  <p className="text-lg font-semibold text-white/80">
    Nothing here yet
  </p>
  <p className="text-sm text-white/60 mt-2">
    Data will appear once actions are taken
  </p>
</div>

      )}

      <div className="grid gap-6">
        {applications.map((app) => (
          <div
            key={app._id}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6"
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold">
                  {app.job.title}
                </h3>
                <p className="text-xs text-white/70">
                  Company: {app.job.company || "Hiring Company"}
                </p>
              </div>

              <span
                className={`px-3 py-1 text-xs rounded-full ${statusStyle(
                  app.status
                )}`}
              >
                {app.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Applications;
