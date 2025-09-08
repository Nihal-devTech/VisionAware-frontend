import { motion, AnimatePresence } from "framer-motion";
import { useContext, useState } from "react";
import { FaTools, FaUsers, FaChartLine, FaCog, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";

const Welcome = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext);

  const handleTools = () => {
    navigate('/tools');
  }
  const handleCommunity = () => {
    navigate('/community');
  }
  const handleProgress = () => {
    navigate('/progress');
  }

  const handleLogOut = () => {
    setUser(null);
    setIsProfileOpen(false);
    navigate("/register");
  }

  return (
    <>
      <div className="bg-neutral-900 min-h-screen text-white flex flex-col relative overflow-hidden">
        {/* Profile Icon (Top Right) */}
        <div className="absolute top-4 right-4">
          <FaUserCircle
            className="text-3xl cursor-pointer hover:text-gray-400"
            onClick={() => setIsProfileOpen(true)}
          />
        </div>

        {/* Hero Section */}
        <div className="flex flex-col items-center justify-center py-16 text-center px-6">
          <motion.h1
            className="text-4xl mb-4"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Welcome Visionaware User
          </motion.h1>

          <p className="text-lg text-gray-300 max-w-xl">
            Explore the purpose...
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-6 pb-16 flex-grow">

          {/**Tools */}
          <button onClick={handleTools}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-neutral-800 rounded-2xl p-6 shadow-lg flex flex-col items-center"
            >
              <FaTools className="text-3xl mb-3 text-blue-400" />
              <h2 className="font-righteous text-xl mb-2">Tools</h2>
              <p className="text-gray-400 text-sm text-center">
                Click to access smart tools.
              </p>
            </motion.div>
          </button>


          {/**Community */}
          <button onClick={handleCommunity}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-neutral-800 rounded-2xl p-6 shadow-lg flex flex-col items-center"
            >
              <FaUsers className="text-3xl mb-3 text-blue-400" />
              <h2 className="font-righteous text-xl mb-2">Community</h2>
              <p className="text-gray-400 text-sm text-center">
                Connect with others and share your journey.
              </p>
            </motion.div>
          </button>

          {/**Progress */}
          <button onClick={handleProgress}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-neutral-800 rounded-2xl p-6 shadow-lg flex flex-col items-center"
            >
              <FaChartLine className="text-3xl mb-3 text-blue-400" />
              <h2 className="font-righteous text-xl mb-2">Progress</h2>
              <p className="text-gray-400 text-sm text-center">
                Track your growth and achievements.
              </p>
            </motion.div>
          </button>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-neutral-800 rounded-2xl p-6 shadow-lg flex flex-col items-center"
          >
            <FaCog className="text-3xl mb-3 text-blue-400" />
            <h2 className="font-righteous text-xl mb-2">Settings</h2>
            <p className="text-gray-400 text-sm text-center">
              Customize your Visionaware experience.
            </p>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="bg-neutral-800 text-gray-400 text-sm text-center py-4">
          © {new Date().getFullYear()} Visionaware · All rights reserved
        </footer>

        {/* Profile Panel */}
        <AnimatePresence>
          {isProfileOpen && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 80, damping: 15 }}
              className="fixed top-0 right-0 w-72 h-full bg-neutral-800 shadow-lg p-6 flex flex-col z-50"
            >
              {/* Close button */}
              <button
                onClick={() => setIsProfileOpen(false)}
                className="self-end text-gray-400 hover:text-white"
              >
                ✕
              </button>

              {/* Profile Content */}
              <div className="flex flex-col items-center mt-8">
                <FaUserCircle className="text-6xl mb-4 text-gray-300" />
                <h2 className="font-righteous text-xl mb-2">{user?.firstName || "Guest"}</h2>
                <p className="text-gray-400 mb-6">{user?.email || "No email"}</p>
                <button className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition">
                  Edit Profile
                </button>
                <button onClick={handleLogOut} className="mt-4 bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition">
                  Logout
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Welcome;
