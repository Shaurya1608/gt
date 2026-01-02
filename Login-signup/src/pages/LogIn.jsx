// src/pages/LogIn.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const LogIn = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // later: call login API with `form`
    console.log("Log in", form);
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      <div className="w-full max-w-105 px-6 pt-10 pb-10">
        <button
          onClick={() => navigate(-1)}
          className="h-8 w-8 rounded-full border border-white/40 flex items-center justify-center mb-6"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <h2 className="text-lg font-semibold">Welcome Back to</h2>
        <p className="text-2xl font-extrabold mb-8">Gamer Thred!!</p>

        <h3 className="text-2xl text-center mb-4">Log In</h3>

        <form
          onSubmit={handleSubmit}
          className="mt-2 rounded-3xl bg-[#f8ddb0] px-5 py-6 shadow-lg"
        >
          <h4 className="mb-4 text-center text-lg font-semibold text-gray-800">
            Log In
          </h4>

          <div className="mb-3">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="E mail"
              className="w-full rounded-full bg-white px-4 py-2.5 text-[13px] text-gray-800 placeholder:text-gray-500 outline-none shadow"
            />
          </div>

          <div className="mb-2">
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full rounded-full bg-white px-4 py-2.5 text-[13px] text-gray-800 placeholder:text-gray-500 outline-none shadow"
            />
          </div>

          <div className="mb-4 text-right text-[10px] text-gray-600">
            <button className="cursor-pointer">
            Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#100019] text-white py-2.5 text-sm font-semibold shadow-md mb-4 cursor-pointer"
          >
            Log In
          </button>

          <div className="flex items-center justify-center gap-3 text-[11px] text-gray-600 mb-3">
            <span className="flex-1 h-px bg-gray-400" />
            <span>OR</span>
            <span className="flex-1 h-px bg-gray-400" />
          </div>

          {/* social icons placeholders */}
          <div className="flex justify-center gap-4">
            {["G", "f", ""].map((label) => (
              <div
                key={label}
                className="h-7 w-7 rounded-full bg-white flex items-center justify-center text-xs text-gray-800 shadow"
              >
                {label}
              </div>
            ))}
          </div>
        </form>
      </div>
    </div>
  );
};

export default LogIn;
