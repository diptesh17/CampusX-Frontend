import { useState } from "react";
import api from "../../api/axios.js";

const CreateJob = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    minCgpa: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/jobs", form);
    setMessage("Job created successfully");
    setForm({ title: "", description: "", minCgpa: "" });
  };

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-2xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-xl p-8">

        <h2 className="text-2xl font-bold mb-6">
          Create New Job
        </h2>

        {message && (
          <div className="mb-4 px-4 py-2 rounded-lg bg-green-500/20 text-green-300 text-sm">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            name="title"
            placeholder="Job Title"
            className="modern-input"
            value={form.title}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Job Description"
            rows={4}
            className="modern-input resize-none"
            value={form.description}
            onChange={handleChange}
          />

          <input
            name="minCgpa"
            placeholder="Minimum CGPA"
            className="modern-input"
            value={form.minCgpa}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 font-semibold hover:opacity-90 transition"
          >
            Publish Job
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateJob;
