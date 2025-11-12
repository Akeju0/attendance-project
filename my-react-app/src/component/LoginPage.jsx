import React from "react";
import loginImage from "../assets/laptop.png";
 import ekitilogo from "../assets/ekitilogo.png"
 import { Link } from "react-router-dom";

// inside your form:
<p className="text-center text-gray-600 text-sm mt-4">
  Don’t You Have An Account?{" "}
  <Link
    to="/signup"
    className="text-orange-600 cursor-pointer font-semibold hover:underline"
  >
    Sign Up
  </Link>
</p>

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-orange-600 flex items-center justify-between px-8 py-3 text-white h-30">
        <div className="mb-11 flex items-center gap-3">
          <img
            src={ekitilogo}
            alt="Ekiti MSME ICT Hub Log"
            className="h-10 w-auto"
          />
          <h1 className="text-xl text-4x1 font-extrabold ">EKITI MSME ICT HUB</h1>
        </div>
        <nav className=" mb-11 flex items-center gap-4">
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
          <div className="w-full md:w-1/2 p-8 bg-green-50">
            <h2 className="text-orange-600 text-xl font-semibold mb-6">
              Hello Admin
            </h2>
            <form>
              <label className="block mb-2 font-extrabold text-lg">Email</label>
              <input
                type="email"
                placeholder="Example@Email.Com"
                className="w-full mb-4 px-3 py-2 rounded border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 "
              />

              <label className="block mb-2 font-extrabold text-lg">Password</label>
              <div className="relative mb-3">
                <input
                  type="password"
                  placeholder="At Least 8 Characters"
                  className="w-full px-3 py-2 rounded border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <span className="absolute right-3 top-2.5 cursor-pointer text-gray-500">
                  👁️
                </span>
              </div>

              <div className="text-right text-orange-600 text-lg mb-4 cursor-pointer font-semibold">
                Forgot Password?
              </div>

              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-2 rounded font-semibold hover:bg-orange-700"
              >
                Sign In
              </button>

              <p className="text-center text-gray-600 text-sm mt-4">
  Don’t You Have An Account?{" "}
  <Link
    to="/signup"
    className="text-orange-600 cursor-pointer font-semibold hover:underline"
  >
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
      <footer className= " bg-green-900 text-white  text-center py-4 text-lg h-30  ">
        <div className="flex flex-col md:flex-row items-center justify-center gap-2">
          <img 
        src={ekitilogo} alt="Ekiti logo"
           className="h-10" />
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