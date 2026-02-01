import { useEffect, useState } from "react";
import api from "../../api/axios.js";

const Profile = () => {
  const [form, setForm] = useState({
    cgpa: "",
    leetcode: "",
    geeksforgeeks: "",
    codeforces: "",
    codechef: ""
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/candidate/profile");
        setForm(res.data);
      } catch(error) {
        console.error("Failed to fetch profile", error);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/candidate/profile", form);
    setMessage("Profile saved successfully");
  };

  
return (
  <div className="flex justify-center">
    <div className="w-full max-w-2xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-xl p-6">
      
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">
          Your Profile
        </h2>
        <p className="text-xs text-white/70 mt-1">
          Visible to recruiters during screening
        </p>
      </div>

      {message && (
        <div className="mb-4 px-4 py-2 rounded-lg bg-green-500/20 text-green-300 text-xs">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Academic */}
        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <h3 className="text-sm font-semibold mb-2">
            🎓 Academic
          </h3>
          <input
            name="cgpa"
            placeholder="CGPA (eg. 8.75)"
            className="modern-input"
            onChange={handleChange}
            value={form.cgpa}
          />
        </div>

        {/* Coding */}
        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <h3 className="text-sm font-semibold mb-3">
            💻 Coding Profiles
          </h3>

          <div className="grid gap-3">
            <input name="leetcode" placeholder="LeetCode URL" className="modern-input" onChange={handleChange} value={form.leetcode} />
            <input name="geeksforgeeks" placeholder="GFG URL" className="modern-input" onChange={handleChange} value={form.geeksforgeeks} />
            <input name="codeforces" placeholder="Codeforces URL" className="modern-input" onChange={handleChange} value={form.codeforces} />
            <input name="codechef" placeholder="CodeChef URL" className="modern-input" onChange={handleChange} value={form.codechef} />
          </div>
        </div>

        {/* Action */}
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 font-semibold text-white hover:opacity-90 transition"
        >
          Save Profile
        </button>

      </form>
    </div>
  </div>
);




};

export default Profile;
