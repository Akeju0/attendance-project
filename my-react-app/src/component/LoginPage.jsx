import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import loginImage from "../assets/laptop.png";
import ekitilogo from "../assets/ekitilogo.png";

export default function SignInPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
     };

      // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "https://attendanceprj.onrender.com/api/v1/auth/signin",
        formData
      );

      setMessage("✅ Signin successful!");
      console.log("Response:", response.data);

      // Save token if returned
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }
      // Navigate to dashboard
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (error) {
      console.error("Error:", error);
      setMessage(
        error.response?.data?.message || "❌ Signin failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-orange-600 flex items-center justify-between px-8 py-3 text-white h-30">
        <div className="mb-11 flex items-center gap-3">
          <img
            src={ekitilogo}
            alt="Ekiti MSME ICT Hub Logo"
            className="h-10 w-auto"
          />
          <h1 className="text-xl  font-extrabold">EKITI MSME ICT HUB</h1>
        </div>
        <nav className="mb-11 flex items-center gap-4">
          <button className="bg-yellow-400 text-black px-3 py-1 rounded text-sm font-semibold hover:bg-yellow-500">
            Home
          </button>
          <button className="bg-yellow-400 text-black px-3 py-1 rounded text-sm font-semibold hover:bg-yellow-500">
            Mark Attendance
          </button>
        </nav>
        </header>

      {/* Main Content */}
      <main className="flex-1 flex justify-center items-center bg-gray-50 py-10">
        <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row w-[90%] md:w-[70%] lg:w-[60%] overflow-hidden">
          {/* Left side (form) */}
          <div className="w-full md:w-1/2 p-8 bg-green-50">
            <h2 className="text-orange-600 text-xl font-semibold mb-6">
              Hello Admin
            </h2>
            <form onSubmit={handleSubmit}>
              <label className="block mb-2 font-extrabold text-lg">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Example@Email.Com"
                className="w-full mb-4 px-3 py-2 rounded border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                required
              />
               <label className="block mb-2 font-extrabold text-lg">Password</label>
              <div className="relative mb-3">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At Least 8 Characters"
                  className="w-full px-3 py-2 rounded border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-3 top-2.5 cursor-pointer text-gray-500 hover:text-gray-700 focus:outline-none"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>

              <div className="text-right text-orange-600 text-lg mb-4 cursor-pointer font-semibold hover:text-orange-700">
                Forgot Password?
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-600 text-white py-2 rounded font-semibold hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>

              {message && (
                <p className={`text-center text-sm font-semibold mt-4 ${message.includes("✅") ? "text-green-600" : "text-red-600"}`}>
                  {message}
                </p>
              )}

              <p className="text-center text-gray-600 text-sm mt-4">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="text-orange-600 cursor-pointer font-semibold hover:underline">
                    Sign Up
                </Link>
              </p>
            </form>
          </div>

          {/* Right side (image) */}
          <div className="w-full md:w-1/2 bg-orange-50 flex justify-center items-center">
            <img
              src={loginImage}
              alt="Admin with laptop"
              className="object-contain max-h-[600px]"
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-green-900 text-white text-center py-4 text-lg h-30">
        <div className="flex flex-col md:flex-row items-center justify-center gap-2">
          <img src={ekitilogo} alt="Ekiti logo" className="h-10" />
          <p>
            Powered By{" "}
             <a
              href="#"
              className="text-white font-semibold underline hover:text-yellow-300"
            >
              Wakocode
            </a>{" "}
            |{" "}
            <a href="#" className="text-white underline hover:text-yellow-300">
              Terms & Conditions
            </a>{" "}
            | © 2025 All Rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
}