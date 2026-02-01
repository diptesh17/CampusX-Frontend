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
    <div className="grid gap-4 max-w-3xl">
      {jobs.map((job) => (
        <div key={job._id} className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold text-lg">{job.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{job.description}</p>

          <button
            onClick={() => applyJob(job._id)}
            className="mt-3 px-4 py-2 bg-green-600 text-white rounded-md"
          >
            Apply
          </button>
        </div>
      ))}
    </div>
  );
};

export default Jobs;
