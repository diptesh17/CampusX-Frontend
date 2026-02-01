import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios.js";

const HRJobs = () => {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await api.get("/jobs/hr");
      setJobs(res.data);
    };
    fetchJobs();
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Your Job Listings</h2>
        <p className="text-sm text-white/70 mt-1">
          Manage and track applications
        </p>
      </div>

      {jobs.length === 0 && (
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
        {jobs.map((job) => (
          <div
            key={job._id}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg"
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-semibold">{job.title}</h3>
                <p className="text-xs text-white/70 mt-1">
                  Minimum CGPA: {job.minCgpa || "NA"}
                </p>
              </div>

              <button
                onClick={() =>
                  navigate(`/hr/jobs/${job._id}/applicants`)
                }
                className="px-4 py-2 rounded-xl bg-blue-500/80 hover:bg-blue-500 transition text-sm"
              >
                View Applicants
              </button>

              <button
  onClick={() => navigate(`/hr/jobs/${job._id}/analytics`)}
  className="px-4 py-2 rounded-xl bg-purple-500/80 hover:bg-purple-500 transition text-sm"
>
  View Analytics
</button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HRJobs;
