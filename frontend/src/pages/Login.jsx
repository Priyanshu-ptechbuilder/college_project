import React, { useState } from "react";
import axios from "axios";
import loginlogo from "../assets/loginlogo.png";
import { useAuth } from "../../../backend/context/authContext.js";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // from here we will call api to send the credentials for varificaiton
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );
      // now we have to generate the token for api
      // console.log(response);
      if (response.data.success) {
        // alert("Successfully login")
        // we need to store token in local storage for further operation
        login(response.data.user);

        // for front end timeout for session and alert
        // localStorage.setItem("token", response.data.token) /* original code  */
        const expiryTime = Date.now() + 30 * 60 * 1000; // 10 minutes
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("tokenExpiry", expiryTime); /* new for front end session expiry 
        must be same with backend expirein in authController.js */



        if (response.data.user.role == "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/employee-dashboard");
        }
      }

      // after this close front end went to server side to find teh data form api went
    } catch (error) {
      // console.log(error)
      if (error.response && !error.response.data.success) {
        setError(error.response.data.error);
      } else {
        setError("Server Error");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-rose-50 to-emerald-50 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* left panel - image + branding */}
        <div className="hidden md:flex flex-col items-center justify-center space-y-6 px-6">
          <div className="w-full rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-300">
            <img
              src={loginlogo}
              alt="Illustration"
              className="w-full h-72 object-cover"
            />
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-sky-700">Welcome back!</h3>
           
          </div>

          
        </div>

        {/* right panel - form */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-100 p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold text-sky-800">
              AI Staff System Login</h2>
            
          </div>

          {error && (
            <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 px-4 py-2 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-800 focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none transition"
                placeholder="you@company.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-800 focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none transition"
                placeholder="Enter your password"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center space-x-2 text-slate-600">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-teal-600 rounded border-slate-300"
                />
                <span>Remember me</span>
              </label>
              <a href="/forgot" className="text-sky-700 hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full mt-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-700 hover:to-sky-700 text-white font-semibold py-3 rounded-lg shadow-md transition-transform active:scale-95"
            >
              Sign in
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-600">
            Don’t have an account?{" "}
            <a
              href="/register"
              className="text-teal-700 font-semibold hover:underline"
            >
              Sign up
            </a>
          </div>

          {/* mobile-friendly small image/brand below form */}
          <div className="md:hidden mt-6 text-center">
            <img
              src={loginlogo}
              alt="brand"
              className="mx-auto w-40 h-24 object-contain"
            />
            <p className="mt-3 text-xs text-slate-500">
              Secure access • Admin & Employee
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
