import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "CANDIDATE"
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/auth/register", form);
    navigate("/login");
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
    <div className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 text-white">

      <h2 className="text-2xl font-bold text-center tracking-tight">
        Create Account
      </h2>
      <p className="text-xs text-white/70 text-center mt-1">
        Join CampusX recruitment platform
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input name="name" placeholder="Full Name" className="modern-input" onChange={handleChange} />
        <input name="email" placeholder="Email" className="modern-input" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" className="modern-input" onChange={handleChange} />

        <select
          name="role"
          className="modern-input bg-white/90 text-gray-900"
          onChange={handleChange}
        >
          <option value="CANDIDATE">Candidate</option>
          <option value="HR">HR</option>
        </select>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 font-semibold hover:opacity-90 transition"
        >
          Register
        </button>
      </form>

      <p className="text-xs text-center text-white/70 mt-6">
        Already have an account?{" "}
        <span
          onClick={() => navigate("/login")}
          className="text-blue-400 cursor-pointer font-medium"
        >
          Login
        </span>
      </p>
    </div>
  </div>
);

};

export default Register;
