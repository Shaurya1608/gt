// src/pages/SignUp.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const SignUp = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // later: call signup API here with `form`
    console.log("Sign up data", form);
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

        <h2 className="text-lg font-semibold">Welcome to</h2>
        <p className="text-2xl font-extrabold mb-8">Gamer Thred!!</p>

        <h3 className="text-2xl text-center mb-4 ">Sign In</h3>

        <form
          onSubmit={handleSubmit}
          className="mt-2 rounded-3xl bg-[#f8ddb0] px-5 py-6 shadow-lg"
        >
          <h4 className="mb-4 text-center text-lg font-semibold text-gray-800">
            Create account
          </h4>

          {["email", "username", "password", "confirmPassword"].map((field) => (
            <div key={field} className="mb-3">
              <input
                type={field.toLowerCase().includes("password") ? "password" : "email" && field === "email" ? "email" : "text"}
                name={field}
                value={form[field]}
                onChange={handleChange}
                placeholder={
                  field === "email"
                    ? "E mail"
                    : field === "username"
                    ? "Username"
                    : field === "password"
                    ? "Password"
                    : "Confirm Password"
                }
                className="w-full rounded-full bg-white px-4 py-2.5 text-[13px] text-gray-800 placeholder:text-gray-500 outline-none shadow"
              />
            </div>
          ))}

          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-[#100019] text-white py-2.5 text-sm font-semibold shadow-md cursor-pointer"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
