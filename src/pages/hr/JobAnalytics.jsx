import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios.js";

const JobAnalytics = () => {
  const { jobId } = useParams();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await api.get(`/hr/jobs/${jobId}/stats`);
      setStats(res.data);
    };
    fetchStats();
  }, [jobId]);

  if (!stats) return null;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Job Analytics</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white/10 border border-white/20 rounded-2xl p-6">
          <p className="text-sm text-white/70">Total Applicants</p>
          <h3 className="text-3xl font-bold mt-2">
            {stats.total}
          </h3>
        </div>

        <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-6">
          <p className="text-sm text-green-300">Selected</p>
          <h3 className="text-3xl font-bold mt-2 text-green-300">
            {stats.selected}
          </h3>
        </div>

        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6">
          <p className="text-sm text-red-300">Rejected</p>
          <h3 className="text-3xl font-bold mt-2 text-red-300">
            {stats.rejected}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default JobAnalytics;
