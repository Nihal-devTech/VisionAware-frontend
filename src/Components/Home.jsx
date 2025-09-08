import React from "react";
import { motion } from "framer-motion";
import index from '../assets'
import { FaArrowRight } from "react-icons/fa";
import { Link, Navigate, useNavigate } from "react-router-dom";
import UserReg from "./UserReg";

const Home = () => {

  const navigate = useNavigate();

  const handleOnClick = () => {
    navigate("/register");
  }
  return (
    <div className="bg-neutral-900 min-h-screen flex flex-col items-center justify-center text-center text-white p-6" onClick={handleOnClick}>
      <Link to="/register" className="absolute top-6 right-6 hover:text-blue-200 transition-colors"><FaArrowRight /></Link>
      {/* Image  */}
      <motion.img
        src={index.WelcomeImg}
        alt="Visionaware"
        className="w-40 h-40 mb-6"
        initial={{ y: -200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 90,
          damping: 10,
        }}
      />

      {/* Heading */}
      <h1 className="font-righteous text-4xl mb-2">
        Visionaware
      </h1>

      {/* Sub-heading */}
      <p className="text-lg text-gray-300">
        Empowering independence through Technology
      </p>
    </div >
  );
};

export default Home;
