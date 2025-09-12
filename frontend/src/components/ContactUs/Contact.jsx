// import React, { useState, useEffect, Profiler } from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Link,
//   useLocation,
//   useNavigate,
// } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Mail,
//   User,
//   MessageCircle,
//   Send,
//   Sparkles,
//   Phone,
//   MapPin,
//   Clock,
//   Zap,
//   Heart,
//   Star,
//   Orbit,
// } from "lucide-react";

// function Contact() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });
//   const [activeField, setActiveField] = useState(null);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form submitted:", formData);
//     setFormData({ name: "", email: "", message: "" });
//   };

//   return (
//     <div className="min-h-screen flex">
//       {/* Left Side - Interactive Visual */}
//       <motion.div
//         className="flex-1 relative overflow-hidden"
//         style={{
//           background:
//             "linear-gradient(to bottom right, #948979, #393E46, #222831)",
//         }}
//         initial={{ x: -100, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//       >
//         <div className="absolute inset-0 flex items-center justify-center">
//           <motion.div
//             className="text-center text-white"
//             animate={{
//               scale: activeField ? 1.1 : 1,
//               rotate: activeField ? 5 : 0,
//             }}
//           >
//             <motion.div
//               className="text-8xl mb-4"
//               animate={{
//                 rotateY: activeField === "name" ? 360 : 0,
//               }}
//               transition={{ duration: 0.6 }}
//             >
//               👋
//             </motion.div>
//             <h2 className="text-4xl font-bold mb-4">Ready to Chat?</h2>
//             <p className="text-xl opacity-90">We'd love to hear from you!</p>
//           </motion.div>
//         </div>

//         {/* Floating Elements */}
//         {[...Array(6)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute w-16 h-16 bg-white/20 rounded-full"
//             style={{
//               left: `${20 + i * 15}%`,
//               top: `${20 + (i % 2) * 40}%`,
//             }}
//             animate={{
//               y: [-20, 20, -20],
//               rotate: [0, 180, 360],
//             }}
//             transition={{
//               duration: 3 + i,
//               repeat: Infinity,
//               delay: i * 0.5,
//             }}
//           />
//         ))}
//       </motion.div>

//       {/* Right Side - Form */}
//       <motion.div
//         className="flex-1 bg-gray-900 flex items-center justify-center p-8"
//         initial={{ x: 100, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//       >
//         <div className="max-w-md w-full">
//           <motion.h2
//             className="text-3xl font-bold text-white mb-8"
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.3 }}
//           >
//             Get in Touch
//           </motion.h2>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             {[
//               { label: "Name", field: "name", type: "text", icon: User },
//               { label: "Email", field: "email", type: "email", icon: Mail },
//               {
//                 label: "Message",
//                 field: "message",
//                 type: "textarea",
//                 icon: MessageCircle,
//               },
//             ].map(({ label, field, type, icon: Icon }, index) => (
//               <motion.div
//                 key={field}
//                 className="relative"
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: 0.4 + index * 0.1 }}
//               >
//                 <label className="block text-gray-300 mb-2 font-medium">
//                   {label}
//                 </label>
//                 <div className="relative group">
//                   <Icon className="absolute left-3 top-4 text-gray-400 w-5 h-5 transition-colors group-focus-within:text-cyan-400" />
//                   {type === "textarea" ? (
//                     <textarea
//                       value={formData[field]}
//                       onChange={(e) =>
//                         setFormData({ ...formData, [field]: e.target.value })
//                       }
//                       onFocus={() => setActiveField(field)}
//                       onBlur={() => setActiveField(null)}
//                       rows={4}
//                       className="w-full pl-12 pr-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-lg text-white focus:ring-0 focus:border-cyan-400 transition-all"
//                       required
//                     />
//                   ) : (
//                     <input
//                       type={type}
//                       value={formData[field]}
//                       onChange={(e) =>
//                         setFormData({ ...formData, [field]: e.target.value })
//                       }
//                       onFocus={() => setActiveField(field)}
//                       onBlur={() => setActiveField(null)}
//                       className="w-full pl-12 pr-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-lg text-white focus:ring-0 focus:border-cyan-400 transition-all"
//                       required
//                     />
//                   )}
//                 </div>
//               </motion.div>
//             ))}

//             <motion.button
//               type="submit"
//               className="w-full text-white py-3 rounded-lg font-semibold relative overflow-hidden group"
//               style={{
//                 background: "linear-gradient(to right, #393E46, #222831)",
//               }}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.8 }}
//             >
//               <motion.div
//                 className="absolute inset-0"
//                 style={{
//                   background: "linear-gradient(to right, #948979, #393E46)",
//                 }}
//                 initial={{ x: "-100%" }}
//                 whileHover={{ x: "0%" }}
//                 transition={{ type: "tween" }}
//               />
//               <span className="relative">Send Message</span>
//             </motion.button>
//           </form>
//         </div>
//       </motion.div>
//     </div>
//   );
// }

// export default Contact;
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  User,
  MessageCircle,
  Send,
  Sparkles,
  Phone,
  MapPin,
  Clock,
  Zap,
  Heart,
  Star,
  Orbit,
} from "lucide-react";
import axios from "axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [activeField, setActiveField] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/contact/submit",
        formData
      );

      if (response.data.success) {
        setMessage(response.data.message);
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to send message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Interactive Visual */}
      <motion.div
        className="flex-1 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(to bottom right, #948979, #393E46, #222831)",
        }}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="text-center text-white"
            animate={{
              scale: activeField ? 1.1 : 1,
              rotate: activeField ? 5 : 0,
            }}
          >
            <motion.div
              className="text-8xl mb-4"
              animate={{
                rotateY: activeField === "name" ? 360 : 0,
              }}
              transition={{ duration: 0.6 }}
            >
              👋
            </motion.div>
            <h2 className="text-4xl font-bold mb-4">Ready to Chat?</h2>
            <p className="text-xl opacity-90">We'd love to hear from you!</p>
          </motion.div>
        </div>

        {/* Floating Elements */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-16 h-16 bg-white/20 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${20 + (i % 2) * 40}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </motion.div>

      {/* Right Side - Form */}
      <motion.div
        className="flex-1 bg-gray-900 flex items-center justify-center p-8"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
      >
        <div className="max-w-md w-full">
          <motion.h2
            className="text-3xl font-bold text-white mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Get in Touch
          </motion.h2>

          {message && (
            <motion.div
              className="bg-green-500/20 border border-green-500 text-white p-3 rounded-lg mb-4"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {message}
            </motion.div>
          )}

          {error && (
            <motion.div
              className="bg-red-500/20 border border-red-500 text-white p-3 rounded-lg mb-4"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {[
              { label: "Name", field: "name", type: "text", icon: User },
              { label: "Email", field: "email", type: "email", icon: Mail },
              {
                label: "Message",
                field: "message",
                type: "textarea",
                icon: MessageCircle,
              },
            ].map(({ label, field, type, icon: Icon }, index) => (
              <motion.div
                key={field}
                className="relative"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <label className="block text-gray-300 mb-2 font-medium">
                  {label}
                </label>
                <div className="relative group">
                  <Icon className="absolute left-3 top-4 text-gray-400 w-5 h-5 transition-colors group-focus-within:text-cyan-400" />
                  {type === "textarea" ? (
                    <textarea
                      value={formData[field]}
                      onChange={(e) =>
                        setFormData({ ...formData, [field]: e.target.value })
                      }
                      onFocus={() => setActiveField(field)}
                      onBlur={() => setActiveField(null)}
                      rows={4}
                      className="w-full pl-12 pr-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-lg text-white focus:ring-0 focus:border-cyan-400 transition-all"
                      required
                    />
                  ) : (
                    <input
                      type={type}
                      value={formData[field]}
                      onChange={(e) =>
                        setFormData({ ...formData, [field]: e.target.value })
                      }
                      onFocus={() => setActiveField(field)}
                      onBlur={() => setActiveField(null)}
                      className="w-full pl-12 pr-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-lg text-white focus:ring-0 focus:border-cyan-400 transition-all"
                      required
                    />
                  )}
                </div>
              </motion.div>
            ))}

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full text-white py-3 rounded-lg font-semibold relative overflow-hidden group disabled:opacity-50"
              style={{
                background: "linear-gradient(to right, #393E46, #222831)",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to right, #948979, #393E46)",
                }}
                initial={{ x: "-100%" }}
                whileHover={{ x: "0%" }}
                transition={{ type: "tween" }}
              />
              <span className="relative">
                {loading ? "Sending..." : "Send Message"}
              </span>
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

export default Contact;
