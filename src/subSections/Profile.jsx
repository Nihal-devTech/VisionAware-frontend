import React, { useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaUserCircle } from "react-icons/fa";
import { UserContext } from "../Components/UserContext";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, setUser } = useContext(UserContext);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/"); // send back to home/login
  };

  return (
    <div className="bg-neutral-900 min-h-screen text-white relative overflow-hidden">
      {/* Profile Icon (top right) */}
      <div className="absolute top-4 right-4">
        <FaUserCircle
          className="text-3xl cursor-pointer hover:text-gray-400"
          onClick={() => setIsProfileOpen(true)}
        />
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="font-righteous text-4xl mb-4">Welcome to VisionAware</h1>
        <p className="text-lg text-gray-300 max-w-xl">
          Empowering independence through technology.
        </p>
      </div>

      {/* Profile Panel */}
      <AnimatePresence>
        {isProfileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="fixed top-0 right-0 w-80 h-full bg-neutral-800 shadow-lg p-6 flex flex-col"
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
              <h2 className="font-righteous text-xl mb-2">
                {user?.name || "Guest"}
              </h2>
              <p className="text-gray-400">{user?.email || "guest@email.com"}</p>

              {/* Extra fields */}
              {user && (
                <div className="text-sm text-gray-400 mt-4 space-y-1">
                  <p>📞 {user.phone || "N/A"}</p>
                  <p>🏙️ {user.city || "N/A"}</p>
                  <p>🌍 {user.country || "N/A"}</p>
                </div>
              )}

              <button className="mt-6 bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition">
                Edit Profile
              </button>
              <button
                onClick={handleLogout}
                className="mt-4 bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;
