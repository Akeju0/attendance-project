import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import loginImage from "../assets/laptop.png";
import ekitilogo from "../assets/ekitilogo.png";

export default function SignupPage() {
  const navigate = useNavigate(); // ✅ Hook at the top level

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    track: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "https://attendanceprj.onrender.com/api/v1/auth/signup",
        formData
      );

      setMessage("Signup successful!");
      console.log("Response:", response.data);

      // ✅ Navigate to signin page after successful signup
      navigate("/");
    } catch (error) {
      console.error("Error:", error);
      setMessage("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-orange-600 flex items-center justify-between px-8 py-3 text-white h-30">
        <div className="mb-11 flex items-center gap-3">
          <img src={ekitilogo} alt="Ekiti MSME ICT Hub Logo" className="h-10 w-auto" />
          <h1 className="text-xl text-4x1 font-extrabold">EKITI MSME ICT HUB</h1>
        </div>
        <nav className="mb-11 flex items-center gap-4">
          <button className="bg-yellow-400 text-black px-3 py-1 rounded text-sm font-semibold">
            Home
          </button>
          <button className="bg-yellow-400 text-black px-3 py-1 rounded text-sm font-semibold">
            Mark Attendance
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex justify-center items-center bg-gray-50 py-10">
        <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row w-[90%] md:w-[70%] lg:w-[60%] overflow-hidden">
          {/* Left side (form) */}
          <div
            className="w-full md:w-1/2 p-8"
            style={{
              backgroundColor: "#E6F7F3",
              backgroundImage:
                "url('data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath fill=\'%23ffffff33\' d=\'M50 0c27.6 0 50 22.4 50 50S77.6 100 50 100 0 77.6 0 50 22.4 0 50 0z\'/%3E%3C/svg%3E')",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
            }}
          >
            <h2 className="text-orange-600 text-2xl font-bold mb-6">Sign Up</h2>

            <form onSubmit={handleSubmit}>
              <label className="block mb-2 font-extrabold text-lg">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full mb-4 px-3 py-2 rounded border border-gray-300 text-sm focus:ring-2 focus:ring-orange-400 focus:outline-none"
              />

              <label className="block mb-2 font-extrabold text-lg">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Example@Email.Com"
                value={formData.email}
                onChange={handleChange}
                className="w-full mb-4 px-3 py-2 rounded border border-gray-300 text-sm focus:ring-2 focus:ring-orange-400 focus:outline-none"
              />

              <label className="block mb-2 font-extrabold text-lg">Track</label>
              <select
                name="track"
                value={formData.track}
                onChange={handleChange}
                className="w-full mb-4 px-3 py-2 rounded border border-gray-300 text-sm focus:ring-2 focus:ring-orange-400 focus:outline-none"
              >
                <option value="">Select Track</option>
                <option value="Fullstack Development">FULLSTACK DEVELOPMENT</option>
                <option value="Backend Development">BACKEND DEVELOPMENT</option>
                <option value="Cloud Computing">CLOUD COMPUTING</option>
                <option value="Data Analysis">DATA ANALYSIS</option>
                <option value="Cyber Security">CYBER SECURITY</option>
              </select>

              <label className="block mb-2 font-extrabold text-lg">Password</label>
              <input
                type="password"
                name="password"
                placeholder="At Least 8 Characters"
                value={formData.password}
                onChange={handleChange}
                className="w-full mb-4 px-3 py-2 rounded border border-gray-300 text-sm focus:ring-2 focus:ring-orange-400 focus:outline-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-600 text-white py-2 rounded font-semibold hover:bg-orange-700"
              >
                {loading ? "Signing Up..." : "Sign Up"}
              </button>

              {message && (
                <p className="text-center text-sm text-gray-700 mt-4">{message}</p>
              )}

              <p className="text-center text-gray-600 text-sm mt-4">
                Already Have An Account?{" "}
                <Link
                  to="/"
                  className="text-orange-600 cursor-pointer font-semibold hover:underline"
                >
                  Sign In
                </Link>
              </p>
            </form>
          </div>

          {/* Right side (image) */}
          <div className="w-full md:w-1/2 bg-orange-50 flex justify-center items-center">
            <img
              src={loginImage}
              alt="Person with laptop"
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
            <a href="#" className="text-white font-semibold underline hover:text-yellow-300">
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
