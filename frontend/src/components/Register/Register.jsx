import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validate passwords match
    if (registerData.password !== registerData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/users/register",
        {
          username: registerData.username,
          email: registerData.email,
          password: registerData.password,
        },
        {
          withCredentials: true, // Important for cookies
        }
      );

      if (response.data.success) {
        // Registration successful
        navigate("/login", {
          state: { message: "Registration successful. Please login." },
        });
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Registration failed. Please try again."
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
          Register
        </h1>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-white p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-white font-medium mb-2">
              Username
            </label>
            <motion.input
              type="text"
              value={registerData.username}
              onChange={(e) =>
                setRegisterData({ ...registerData, username: e.target.value })
              }
              className="w-full px-4 py-3 bg-[#393E46] border border-[#948979] rounded-lg text-white focus:ring-2 focus:ring-[#948979]"
              whileFocus={{ scale: 1.02 }}
              required
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">Email</label>
            <motion.input
              type="email"
              value={registerData.email}
              onChange={(e) =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
              className="w-full px-4 py-3 bg-[#393E46] border border-[#948979] rounded-lg text-white focus:ring-2 focus:ring-[#948979]"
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
              value={registerData.password}
              onChange={(e) =>
                setRegisterData({ ...registerData, password: e.target.value })
              }
              className="w-full px-4 py-3 bg-[#393E46] border border-[#948979] rounded-lg text-white focus:ring-2 focus:ring-[#948979]"
              whileFocus={{ scale: 1.02 }}
              required
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">
              Confirm Password
            </label>
            <motion.input
              type="password"
              value={registerData.confirmPassword}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  confirmPassword: e.target.value,
                })
              }
              className="w-full px-4 py-3 bg-[#393E46] border border-[#948979] rounded-lg text-white focus:ring-2 focus:ring-[#948979]"
              whileFocus={{ scale: 1.02 }}
              required
            />
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#948979] to-[#393E46] text-white py-3 rounded-lg font-semibold disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? "Registering..." : "Register"}
          </motion.button>
        </form>

        <p className="text-center text-gray-400 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-[#948979] hover:underline">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Register;
