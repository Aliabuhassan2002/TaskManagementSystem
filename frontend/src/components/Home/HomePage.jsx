// // import React, { useState, useEffect, Profiler } from "react";
// import React, { useState } from "react"; // Keep only this import
// import { motion } from "framer-motion";
// import {
//   CheckCircle,
//   Clock,
//   Users,
//   BarChart3,
//   Plus,
//   Calendar,
//   Bell,
//   Search,
//   Menu,
//   X,
// } from "lucide-react";

// function Home() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         delayChildren: 0.3,
//         staggerChildren: 0.2,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut",
//       },
//     },
//   };

//   const cardHoverVariants = {
//     hover: {
//       scale: 1.05,
//       y: -10,
//       transition: {
//         duration: 0.3,
//         ease: "easeInOut",
//       },
//     },
//   };

//   const glassStyle = {
//     background: "rgba(148, 137, 121, 0.1)",
//     backdropFilter: "blur(20px)",
//     border: "1px solid rgba(148, 137, 121, 0.2)",
//   };

//   const darkGlassStyle = {
//     background: "rgba(47, 52, 61, 0.3)",
//     backdropFilter: "blur(20px)",
//     border: "1px solid rgba(148, 137, 121, 0.3)",
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 relative overflow-hidden">
//       {/* Animated background elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         <motion.div
//           animate={{
//             rotate: 360,
//             scale: [1, 1.2, 1],
//           }}
//           transition={{
//             duration: 20,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//           className="absolute -top-32 -right-32 w-96 h-96 rounded-full"
//           style={{
//             background:
//               "radial-gradient(circle, rgba(148, 137, 121, 0.1) 0%, transparent 70%)",
//           }}
//         />
//         <motion.div
//           animate={{
//             rotate: -360,
//             scale: [1, 1.3, 1],
//           }}
//           transition={{
//             duration: 25,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//           className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full"
//           style={{
//             background:
//               "radial-gradient(circle, rgba(47, 52, 61, 0.2) 0%, transparent 70%)",
//           }}
//         />
//       </div>

//       {/* Navigation */}
//       <motion.nav
//         initial={{ y: -100, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.8 }}
//         className="relative z-50 p-6"
//         style={glassStyle}
//       >
//         <div className="max-w-7xl mx-auto flex items-center justify-between">
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="flex items-center space-x-3"
//           >
//             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
//               <CheckCircle className="w-5 h-5 text-white" />
//             </div>
//             <span className="text-2xl font-bold" style={{ color: "#948979" }}>
//               TaskFlow
//             </span>
//           </motion.div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             {["Dashboard", "Projects", "Calendar", "Team"].map((item) => (
//               <motion.a
//                 key={item}
//                 whileHover={{ scale: 1.1, color: "#948979" }}
//                 className="text-white hover:text-opacity-80 transition-colors duration-300 cursor-pointer"
//               >
//                 {item}
//               </motion.a>
//             ))}
//           </div>

//           <div className="hidden md:flex items-center space-x-4">
//             <motion.button
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               className="p-2 rounded-lg text-white hover:bg-white hover:bg-opacity-10 transition-colors duration-300"
//             >
//               <Search className="w-5 h-5" />
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               className="p-2 rounded-lg text-white hover:bg-white hover:bg-opacity-10 transition-colors duration-300"
//             >
//               <Bell className="w-5 h-5" />
//             </motion.button>
//           </div>

//           {/* Mobile menu button */}
//           <motion.button
//             whileTap={{ scale: 0.9 }}
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="md:hidden p-2 rounded-lg text-white"
//           >
//             {isMenuOpen ? (
//               <X className="w-6 h-6" />
//             ) : (
//               <Menu className="w-6 h-6" />
//             )}
//           </motion.button>
//         </div>

//         {/* Mobile Navigation */}
//         <motion.div
//           initial={{ height: 0, opacity: 0 }}
//           animate={{
//             height: isMenuOpen ? "auto" : 0,
//             opacity: isMenuOpen ? 1 : 0,
//           }}
//           transition={{ duration: 0.3 }}
//           className="md:hidden overflow-hidden mt-4"
//         >
//           <div className="flex flex-col space-y-4 py-4">
//             {["Dashboard", "Projects", "Calendar", "Team"].map((item) => (
//               <motion.a
//                 key={item}
//                 whileHover={{ x: 10 }}
//                 className="text-white hover:text-opacity-80 cursor-pointer"
//               >
//                 {item}
//               </motion.a>
//             ))}
//           </div>
//         </motion.div>
//       </motion.nav>

//       {/* Main Content */}
//       <motion.main
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//         className="relative z-10 max-w-7xl mx-auto px-6 py-12"
//       >
//         {/* Hero Section */}
//         <motion.section variants={itemVariants} className="text-center mb-20">
//           <motion.h1
//             className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
//             initial={{ scale: 0.8, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             transition={{ duration: 1, delay: 0.2 }}
//           >
//             Manage Tasks
//             <br />
//             <span style={{ color: "#948979" }}>Effortlessly</span>
//           </motion.h1>
//           <motion.p
//             variants={itemVariants}
//             className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
//           >
//             Streamline your workflow, collaborate with your team, and achieve
//             your goals with our intuitive task management platform.
//           </motion.p>
//           <motion.div
//             variants={itemVariants}
//             className="flex flex-col sm:flex-row gap-4 justify-center items-center"
//           >
//             <motion.button
//               whileHover={{
//                 scale: 1.05,
//                 boxShadow: "0 10px 30px rgba(148, 137, 121, 0.3)",
//               }}
//               whileTap={{ scale: 0.95 }}
//               className="px-8 py-4 rounded-xl text-white font-semibold transition-all duration-300"
//               style={{
//                 background: "linear-gradient(135deg, #948979 0%, #756A5A 100%)",
//               }}
//             >
//               Get Started Free
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="px-8 py-4 rounded-xl text-white font-semibold border border-white border-opacity-20 hover:bg-white hover:bg-opacity-10 transition-all duration-300"
//             >
//               Watch Demo
//             </motion.button>
//           </motion.div>
//         </motion.section>

//         {/* Stats Section */}
//         <motion.section variants={itemVariants} className="mb-20">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//             {[
//               {
//                 icon: CheckCircle,
//                 title: "Tasks Completed",
//                 value: "2,847",
//                 color: "from-green-400 to-emerald-600",
//               },
//               {
//                 icon: Clock,
//                 title: "Hours Saved",
//                 value: "1,253",
//                 color: "from-blue-400 to-cyan-600",
//               },
//               {
//                 icon: Users,
//                 title: "Active Users",
//                 value: "894",
//                 color: "from-purple-400 to-pink-600",
//               },
//               {
//                 icon: BarChart3,
//                 title: "Projects",
//                 value: "156",
//                 color: "from-orange-400 to-red-600",
//               },
//             ].map((stat, index) => (
//               <motion.div
//                 key={stat.title}
//                 variants={cardHoverVariants}
//                 whileHover="hover"
//                 className="p-6 rounded-2xl text-center"
//                 style={darkGlassStyle}
//                 initial={{ y: 50, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//               >
//                 <motion.div
//                   whileHover={{ rotate: 360, scale: 1.1 }}
//                   transition={{ duration: 0.6 }}
//                   className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4`}
//                 >
//                   <stat.icon className="w-6 h-6 text-white" />
//                 </motion.div>
//                 <motion.div
//                   className="text-3xl font-bold text-white mb-2"
//                   initial={{ scale: 0 }}
//                   animate={{ scale: 1 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
//                 >
//                   {stat.value}
//                 </motion.div>
//                 <div className="text-gray-300 text-sm">{stat.title}</div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.section>

//         {/* Features Section */}
//         <motion.section variants={itemVariants} className="mb-20">
//           <motion.h2
//             className="text-4xl font-bold text-center mb-16 text-white"
//             initial={{ y: 30, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.8 }}
//           >
//             Powerful Features for
//             <span style={{ color: "#948979" }}> Modern Teams</span>
//           </motion.h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {[
//               {
//                 title: "Smart Task Management",
//                 description:
//                   "Organize, prioritize, and track your tasks with intelligent automation and customizable workflows.",
//                 icon: CheckCircle,
//                 gradient: "from-blue-500 to-cyan-600",
//               },
//               {
//                 title: "Team Collaboration",
//                 description:
//                   "Work together seamlessly with real-time updates, comments, and file sharing capabilities.",
//                 icon: Users,
//                 gradient: "from-purple-500 to-pink-600",
//               },
//               {
//                 title: "Advanced Analytics",
//                 description:
//                   "Gain insights into your productivity with detailed reports and performance metrics.",
//                 icon: BarChart3,
//                 gradient: "from-orange-500 to-red-600",
//               },
//             ].map((feature, index) => (
//               <motion.div
//                 key={feature.title}
//                 variants={cardHoverVariants}
//                 whileHover="hover"
//                 className="p-8 rounded-3xl"
//                 style={glassStyle}
//                 initial={{ y: 50, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 transition={{ duration: 0.8, delay: index * 0.2 }}
//               >
//                 <motion.div
//                   whileHover={{ scale: 1.1, rotate: 5 }}
//                   className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}
//                 >
//                   <feature.icon className="w-8 h-8 text-white" />
//                 </motion.div>
//                 <h3 className="text-2xl font-bold text-white mb-4">
//                   {feature.title}
//                 </h3>
//                 <p className="text-gray-300 leading-relaxed">
//                   {feature.description}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.section>

//         {/* CTA Section */}
//         <motion.section
//           variants={itemVariants}
//           className="text-center p-12 rounded-3xl"
//           style={darkGlassStyle}
//         >
//           <motion.h2
//             className="text-4xl font-bold text-white mb-6"
//             initial={{ scale: 0.8, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             transition={{ duration: 0.8 }}
//           >
//             Ready to Transform Your Workflow?
//           </motion.h2>
//           <motion.p
//             className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
//             initial={{ y: 20, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//           >
//             Join thousands of teams who have already revolutionized their
//             productivity with TaskFlow.
//           </motion.p>
//           <motion.button
//             whileHover={{
//               scale: 1.05,
//               boxShadow: "0 20px 40px rgba(148, 137, 121, 0.4)",
//             }}
//             whileTap={{ scale: 0.95 }}
//             className="px-10 py-4 rounded-xl text-white font-semibold text-lg flex items-center gap-3 mx-auto transition-all duration-300"
//             style={{
//               background: "linear-gradient(135deg, #948979 0%, #756A5A 100%)",
//             }}
//             initial={{ y: 20, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//           >
//             <Plus className="w-5 h-5" />
//             Start Your Free Trial
//           </motion.button>
//         </motion.section>
//       </motion.main>
//     </div>
//   );
// }

// export default Home;
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Clock,
  Users,
  BarChart3,
  Plus,
  Calendar,
  Bell,
  Search,
  Menu,
  X,
} from "lucide-react";

function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Add this state

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const cardHoverVariants = {
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const glassStyle = {
    background: "rgba(148, 137, 121, 0.1)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(148, 137, 121, 0.2)",
  };

  const darkGlassStyle = {
    background: "rgba(47, 52, 61, 0.3)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(148, 137, 121, 0.3)",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(148, 137, 121, 0.1) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(47, 52, 61, 0.2) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Navigation */}
      {/* <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-50 p-6"
        style={glassStyle}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold" style={{ color: "#948979" }}>
              TaskFlow
            </span>
          </motion.div>

         
          <div className="hidden md:flex items-center space-x-8">
            {["Dashboard", "Projects", "Calendar", "Team"].map((item) => (
              <motion.a
                key={item}
                whileHover={{ scale: 1.1, color: "#948979" }}
                className="text-white hover:text-opacity-80 transition-colors duration-300 cursor-pointer"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg text-white hover:bg-white hover:bg-opacity-10 transition-colors duration-300"
            >
              <Search className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg text-white hover:bg-white hover:bg-opacity-10 transition-colors duration-300"
            >
              <Bell className="w-5 h-5" />
            </motion.button>
          </div>

         
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-white"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </motion.button>
        </div>

       
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: isMenuOpen ? "auto" : 0,
            opacity: isMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden mt-4"
        >
          <div className="flex flex-col space-y-4 py-4">
            {["Dashboard", "Projects", "Calendar", "Team"].map((item) => (
              <motion.a
                key={item}
                whileHover={{ x: 10 }}
                className="text-white hover:text-opacity-80 cursor-pointer"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.nav> */}

      {/* Main Content */}
      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-6 py-12"
      >
        {/* Hero Section */}
        <motion.section variants={itemVariants} className="text-center mb-20">
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Manage Tasks
            <br />
            <span style={{ color: "#948979" }}>Effortlessly</span>
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Streamline your workflow, collaborate with your team, and achieve
            your goals with our intuitive task management platform.
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          ></motion.div>
        </motion.section>

        {/* Stats Section */}
        <motion.section variants={itemVariants} className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                icon: CheckCircle,
                title: "Tasks Completed",
                value: "2,847",
                color: "from-green-400 to-emerald-600",
              },
              {
                icon: Clock,
                title: "Hours Saved",
                value: "1,253",
                color: "from-blue-400 to-cyan-600",
              },
              {
                icon: Users,
                title: "Active Users",
                value: "894",
                color: "from-purple-400 to-pink-600",
              },
              {
                icon: BarChart3,
                title: "Projects",
                value: "156",
                color: "from-orange-400 to-red-600",
              },
            ].map((stat, index) => (
              <motion.div
                key={stat.title}
                variants={cardHoverVariants}
                whileHover="hover"
                className="p-6 rounded-2xl text-center"
                style={darkGlassStyle}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </motion.div>
                <motion.div
                  className="text-3xl font-bold text-white mb-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-300 text-sm">{stat.title}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Features Section */}
        <motion.section variants={itemVariants} className="mb-20">
          <motion.h2
            className="text-4xl font-bold text-center mb-16 text-white"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Powerful Features for
            <span style={{ color: "#948979" }}> Modern Teams</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Smart Task Management",
                description:
                  "Organize, prioritize, and track your tasks with intelligent automation and customizable workflows.",
                icon: CheckCircle,
                gradient: "from-blue-500 to-cyan-600",
              },
              {
                title: "Team Collaboration",
                description:
                  "Work together seamlessly with real-time updates, comments, and file sharing capabilities.",
                icon: Users,
                gradient: "from-purple-500 to-pink-600",
              },
              {
                title: "Advanced Analytics",
                description:
                  "Gain insights into your productivity with detailed reports and performance metrics.",
                icon: BarChart3,
                gradient: "from-orange-500 to-red-600",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={cardHoverVariants}
                whileHover="hover"
                className="p-8 rounded-3xl"
                style={glassStyle}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          variants={itemVariants}
          className="text-center p-12 rounded-3xl"
          style={darkGlassStyle}
        >
          <motion.h2
            className="text-4xl font-bold text-white mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Ready to Transform Your Workflow?
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join thousands of teams who have already revolutionized their
            productivity with TaskFlow.
          </motion.p>
        </motion.section>
      </motion.main>
    </div>
  );
}

export default HomePage;
