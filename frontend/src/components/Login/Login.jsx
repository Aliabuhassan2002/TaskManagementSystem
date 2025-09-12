import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";

function Login() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/users/login",
        {
          email: loginData.email,
          password: loginData.password,
        },
        {
          withCredentials: true, // Important for cookies
        }
      );

      if (response.data.success) {
        // The HTTP-only cookie is now set automatically by the browser
        // No need to store anything in localStorage
        console.log("Login successful, cookie set automatically");

        // Redirect to manage page
        navigate("/manage");
        window.location.reload();
      }
    } catch (error) {
      setError(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        className="bg-[#222831]/50 backdrop-blur-sm p-8 rounded-2xl border border-[#393E46] w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-white mb-8 text-center">
          Login
        </h1>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-white p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-white font-medium mb-2">Email</label>
            <motion.input
              type="email"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
              className="w-full px-4 py-3 bg-[#393E46] border border-[#948979] rounded-lg text-white focus:ring-2 focus:ring-[#948979] focus:border-transparent transition-all"
              whileFocus={{ scale: 1.02 }}
              required
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">
              Password
            </label>
            <motion.input
              type="password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              className="w-full px-4 py-3 bg-[#393E46] border border-[#948979] rounded-lg text-white focus:ring-2 focus:ring-[#948979] focus:border-transparent transition-all"
              whileFocus={{ scale: 1.02 }}
              required
            />
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#948979] to-[#393E46] text-white py-3 rounded-lg font-semibold shadow-lg disabled:opacity-50"
            whileHover={{
              scale: 1.02,
              boxShadow: "0 10px 30px rgba(148, 137, 121, 0.3)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>
        </form>

        <p className="text-center text-gray-400 mt-4">
          Don't have an account?{" "}
          <Link to="/register" className="text-[#948979] hover:underline">
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Login;
