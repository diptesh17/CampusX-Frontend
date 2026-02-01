import { useEffect, useState } from "react";
import api from "../../api/axios.js";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await api.get("/applications/jobs");
      setJobs(res.data);
    };
    fetchJobs();
  }, []);

  const applyJob = async (jobId) => {
    try {
      await api.post(`/applications/apply/${jobId}`);
      alert("Applied successfully");
    } catch {
      alert("Already applied");
    }
  };

  return (
  <div>
    {/* Page Header */}
    <div className="mb-8">
      <h2 className="text-3xl font-bold tracking-tight">
        Open Opportunities
      </h2>
      <p className="text-sm text-white/70 mt-1">
        Apply to roles that match your skills
      </p>
    </div>

    {/* Empty State */}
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

    {/* Jobs Grid */}
    <div className="grid gap-6">
      {jobs.map((job) => (
        <div
          key={job._id}
          className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition"
        >
          {/* Job Title */}
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-semibold">
                {job.title}
              </h3>
              <p className="text-xs text-white/70 mt-1">
                {job.company || "Hiring Company"}
              </p>
            </div>

            <span className="px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300">
              Open
            </span>
          </div>

          {/* Description */}
          <p className="text-sm text-white/80 mt-4 line-clamp-3">
            {job.description}
          </p>

          {/* Footer */}
          <div className="mt-6 flex justify-between items-center">
            <span className="text-xs text-white/60">
              Minimum CGPA: {job.minCgpa || "NA"}
            </span>

            <button
              onClick={() => applyJob(job._id)}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-sm font-semibold hover:opacity-90 transition"
            >
              Apply Now
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

};

export default Jobs;
