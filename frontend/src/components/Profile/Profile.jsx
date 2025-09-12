import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import axios from "axios";

function Profile() {
  const [profileData, setProfileData] = useState({
    username: "",
    email: "",
    joinedDate: "",
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Fetch user data on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/users/me", {
          withCredentials: true,
        });

        if (response.data.success) {
          const user = response.data.user;
          setProfileData({
            username: user.username,
            email: user.email,
            joinedDate: new Date(user.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
            }),
          });
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        setError("Failed to load profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleUpdateProfile = async () => {
    setUpdating(true);
    setMessage("");
    setError("");

    try {
      const response = await axios.put(
        "http://localhost:5000/api/users/profile",
        {
          username: profileData.username,
          email: profileData.email,
        },
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setMessage("Profile updated successfully!");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to update profile. Please try again."
      );
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.h1
          className="text-4xl font-bold text-white mb-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Profile
        </motion.h1>

        <motion.div
          className="bg-[#222831]/50 backdrop-blur-sm p-8 rounded-2xl border border-[#393E46]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {message && (
            <div className="bg-green-500/20 border border-green-500 text-white p-3 rounded-lg mb-4">
              {message}
            </div>
          )}

          {error && (
            <div className="bg-red-500/20 border border-red-500 text-white p-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <div className="text-center mb-8">
            <motion.div
              className="w-24 h-24 bg-gradient-to-r from-[#948979] to-[#393E46] rounded-full mx-auto mb-4 flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
            >
              <User className="h-12 w-12 text-white" />
            </motion.div>
            <h2 className="text-2xl font-bold text-white">
              {profileData.username}
            </h2>
            <p className="text-gray-400">{profileData.email}</p>
            <p className="text-gray-500 text-sm">
              Member since {profileData.joinedDate}
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-white font-medium mb-2">
                Username
              </label>
              <input
                type="text"
                value={profileData.username}
                onChange={(e) =>
                  setProfileData({ ...profileData, username: e.target.value })
                }
                className="w-full px-4 py-3 bg-[#393E46] border border-[#948979] rounded-lg text-white focus:ring-2 focus:ring-[#948979] focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Email</label>
              <input
                type="email"
                value={profileData.email}
                onChange={(e) =>
                  setProfileData({ ...profileData, email: e.target.value })
                }
                className="w-full px-4 py-3 bg-[#393E46] border border-[#948979] rounded-lg text-white focus:ring-2 focus:ring-[#948979] focus:border-transparent transition-all"
              />
            </div>

            <motion.button
              onClick={handleUpdateProfile}
              disabled={updating}
              className="w-full bg-gradient-to-r from-[#948979] to-[#393E46] text-white py-3 rounded-lg font-semibold shadow-lg disabled:opacity-50"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 10px 30px rgba(148, 137, 121, 0.3)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              {updating ? "Updating..." : "Update Profile"}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Profile;
