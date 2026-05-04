import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    alert("Login Successful ✅");

    // future: navigate to dashboard
    // navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-[#EAFBE3] via-[#CFF0B5] to-[#A8DB8F]">

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-green-100">

        <h1 className="text-3xl font-bold text-green-700 text-center mb-6">
          Login
        </h1>

        <div className="flex flex-col gap-4">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          />

        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition shadow-md font-semibold"
        >
          Login
        </button>

        <p className="text-center text-gray-600 mt-4">
          Don't have an account?
          <span
            onClick={() => navigate("/signup")}
            className="text-green-700 font-semibold cursor-pointer ml-1"
          >
            Sign Up
          </span>
        </p>

      </div>

    </div>
  );
};

export default Login;