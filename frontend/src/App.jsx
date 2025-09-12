import React, { useState, useEffect, Profiler } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Mail,
  Info,
  LogIn,
  UserPlus,
  Settings,
  Plus,
  Edit3,
  Trash2,
  Check,
  Filter,
  Search,
  Menu,
  X,
  Heart,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";
import Contact from "./components/ContactUs/Contact";
import About from "./components/About/About";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import Profile from "./components/Profile/Profile";
import Manage from "./components/Manage/Manage";
import HomePage from "./components/Home/HomePage";

// Main App Component with Router
const App = () => {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-[#222831] via-[#393E46] to-[#948979] flex flex-col">
        <Navbar user={user} />

        <main className="flex-1">
          <AnimatedRoutes user={user} setUser={setUser} />
        </main>

        <Footer />
      </div>
    </Router>
  );
};
export default App;

// Animated Routes Component
const AnimatedRoutes = ({ user, setUser }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile user={user} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/manage" element={<Manage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

// Navbar Component
// const Navbar = ({ user }) => {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const location = useLocation();

//   const navItems = [
//     { id: "home", label: "Home", icon: Home, path: "/" },
//     { id: "about", label: "About", icon: Info, path: "/about" },
//     { id: "contact", label: "Contact", icon: Mail, path: "/contact" },
//     { id: "profile", label: "Profile", icon: User, path: "/profile" },
//     {
//       id: "manage",
//       label: "Manage Tasks",
//       icon: Settings,
//       path: "/manage",
//     },
//     { id: "login", label: "Login", icon: LogIn, path: "/login" },
//     {
//       id: "register",
//       label: "Register",
//       icon: UserPlus,
//       path: "/register",
//     },
//   ];

//   return (
//     <motion.nav
//       className="bg-[#222831]/95 backdrop-blur-sm border-b border-[#393E46] sticky top-0 z-50"
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       transition={{ duration: 0.6 }}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16">
//           <motion.div
//             className="flex items-center"
//             whileHover={{ scale: 1.05 }}
//           >
//             <Link to="/" className="flex items-center">
//               <div className="bg-gradient-to-r from-[#948979] to-[#393E46] p-2 rounded-lg">
//                 <Settings className="h-6 w-6 text-white" />
//               </div>
//               <span className="ml-3 text-xl font-bold text-white">
//                 TaskFlow
//               </span>
//             </Link>
//           </motion.div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-8">
//             {[...navItems].map((item) => (
//               <motion.div
//                 key={item.id}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <Link
//                   to={item.path}
//                   className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors
//                     ${
//                       location.pathname === item.path
//                         ? "bg-[#948979] text-white"
//                         : "text-gray-300 hover:text-white hover:bg-[#393E46]"
//                     }`}
//                 >
//                   <item.icon className="h-4 w-4" />
//                   <span>{item.label}</span>
//                 </Link>
//               </motion.div>
//             ))}
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden flex items-center">
//             <motion.button
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               className="text-gray-400 hover:text-white p-2"
//               whileTap={{ scale: 0.9 }}
//             >
//               {isMobileMenuOpen ? (
//                 <X className="h-6 w-6" />
//               ) : (
//                 <Menu className="h-6 w-6" />
//               )}
//             </motion.button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             className="md:hidden bg-[#222831] border-t border-[#393E46]"
//           >
//             <div className="px-2 pt-2 pb-3 space-y-1">
//               {[...navItems].map((item) => (
//                 <motion.div key={item.id} whileHover={{ x: 10 }}>
//                   <Link
//                     to={item.path}
//                     onClick={() => setIsMobileMenuOpen(false)}
//                     className={`flex items-center space-x-2 w-full px-3 py-2 rounded-md text-base font-medium
//                       ${
//                         location.pathname === item.path
//                           ? "bg-[#948979] text-white"
//                           : "text-gray-300 hover:text-white hover:bg-[#393E46]"
//                       }`}
//                   >
//                     <item.icon className="h-4 w-4" />
//                     <span>{item.label}</span>
//                   </Link>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.nav>
//   );
// };
// Navbar Component
const Navbar = ({ user }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Check if user is authenticated
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/users/me", {
          credentials: "include", // Include cookies in the request
        });

        if (response.ok) {
          setIsLoggedIn(true);
        } else {
          setIsLoggedIn(false);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        setIsLoggedIn(false);
      }
    };

    checkAuthStatus();
  }, [user]); // Re-run when user prop changes

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/users/logout", {
        method: "GET",
        credentials: "include",
      });

      if (response.ok) {
        setIsLoggedIn(false);
        navigate("/");
        window.location.reload(); // Refresh to update state
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Always show these tabs
  const commonNavItems = [
    { id: "home", label: "Home", icon: Home, path: "/" },
    { id: "about", label: "About", icon: Info, path: "/about" },
    { id: "contact", label: "Contact", icon: Mail, path: "/contact" },
  ];

  // Show these tabs only when user is logged in
  const authenticatedNavItems = [
    { id: "profile", label: "Profile", icon: User, path: "/profile" },
    { id: "manage", label: "Manage Tasks", icon: Settings, path: "/manage" },
  ];

  // Show these tabs only when user is not logged in
  const unauthenticatedNavItems = [
    { id: "login", label: "Login", icon: LogIn, path: "/login" },
    { id: "register", label: "Register", icon: UserPlus, path: "/register" },
  ];

  // Combine nav items based on authentication status
  const navItems = [
    ...commonNavItems,
    ...(isLoggedIn ? authenticatedNavItems : []),
    ...(!isLoggedIn ? unauthenticatedNavItems : []),
  ];

  return (
    <motion.nav
      className="bg-[#222831]/95 backdrop-blur-sm border-b border-[#393E46] sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <motion.div
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <Link to="/" className="flex items-center">
              <div className="bg-gradient-to-r from-[#948979] to-[#393E46] p-2 rounded-lg">
                <Settings className="h-6 w-6 text-white" />
              </div>
              <span className="ml-3 text-xl font-bold text-white">
                TaskFlow
              </span>
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors
                    ${
                      location.pathname === item.path
                        ? "bg-[#948979] text-white"
                        : "text-gray-300 hover:text-white hover:bg-[#393E46]"
                    }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              </motion.div>
            ))}

            {/* Logout button for authenticated users */}
            {isLoggedIn && (
              <motion.button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-[#393E46] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LogIn className="h-4 w-4" />
                <span>Logout</span>
              </motion.button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-400 hover:text-white p-2"
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#222831] border-t border-[#393E46]"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <motion.div key={item.id} whileHover={{ x: 10 }}>
                  <Link
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-2 w-full px-3 py-2 rounded-md text-base font-medium
                      ${
                        location.pathname === item.path
                          ? "bg-[#948979] text-white"
                          : "text-gray-300 hover:text-white hover:bg-[#393E46]"
                      }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                </motion.div>
              ))}

              {/* Logout button for authenticated users */}
              {isLoggedIn && (
                <motion.button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center space-x-2 w-full px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-[#393E46]"
                  whileHover={{ x: 10 }}
                >
                  <LogIn className="h-4 w-4" />
                  <span>Logout</span>
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
// Footer Component
const Footer = () => {
  return (
    <motion.footer
      className="bg-[#222831] border-t border-[#393E46] py-12"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <motion.div
              className="flex items-center mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <Link to="/" className="flex items-center">
                <div className="bg-gradient-to-r from-[#948979] to-[#393E46] p-2 rounded-lg">
                  <Settings className="h-6 w-6 text-white" />
                </div>
                <span className="ml-3 text-xl font-bold text-white">
                  TaskFlow
                </span>
              </Link>
            </motion.div>
            <p className="text-gray-400 mb-4 max-w-md">
              Streamline your productivity with our intuitive task management
              system. Built for individuals and teams who value efficiency and
              organization.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Github, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Linkedin, href: "#" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="text-gray-400 hover:text-[#948979] transition-colors"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: "Home", path: "/" },
                { label: "About", path: "/about" },
                { label: "Features", path: "/" },
                { label: "Contact", path: "/contact" },
              ].map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              {[
                "Help Center",
                "Documentation",
                "Privacy Policy",
                "Terms of Service",
              ].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <button className="text-gray-400 hover:text-white transition-colors">
                    {item}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-[#393E46] mt-8 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-gray-400 text-sm flex items-center">
            © 2024 TaskFlow. Made with{" "}
            <Heart className="h-4 w-4 mx-1 text-red-500" /> for productivity
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0">
            Built with React & Tailwind CSS
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};
