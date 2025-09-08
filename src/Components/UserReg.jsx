import React, { useContext, useState } from 'react';
import assets from '../assets';
import { useNavigate } from 'react-router-dom';
import { UserContext } from './UserContext';

const UserReg = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);
  const [formData, setFormData] = useState({
    firstName: "",
    phone: "",
    email: "",
    password: "",
    city: "",
    country: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleOnClick = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // simple validation
    if (!formData.firstName || !formData.email || !formData.password) {
      setError("⚠️ Please fill in all required fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("⚠️ Invalid email format.");
      return;
    }
    if (formData.phone && formData.phone.length < 10) {
      setError("⚠️ Phone number must be at least 10 digits.");
      return;
    }

    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setUser({
        firstName: formData.firstName,
        email: formData.email,
        phone: formData.phone,
      })

      setSuccess("✅ Registration successful!");
      setTimeout(() => navigate("/welcome"), 1200);
    } catch (err) {
      setError("❌ Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }

  };

  return (
    <div className="relative min-h-screen flex bg-neutral-900">
      {/* Background image */}
      <img
        src={assets.registration}
        alt="Registration"
        className="w-full h-full object-cover blur-sm brightness-50"
      />
      <div className="absolute inset-0 bg-black/30"></div>
      {/* Overlay */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-10">
        <h1 className="text-5xl font-righteous text-white drop-shadow-xl text-center">
          Discover VisionAware
        </h1>
      </div>

      {/* Form card */}
      <div className="absolute bottom-0 w-full md:w-1/2 bg-white/95 backdrop-blur-md rounded-t-3xl p-8 shadow-lg z-20">
        <h2 className="text-2xl text-neutral-900 mb-6 font-semibold">
          User Registration
        </h2>

        {error && <p className="text-red-600 mb-2">{error}</p>}
        {success && <p className="text-green-600 mb-2">{success}</p>}

        <form className="flex flex-col gap-4">
          <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="number" name="phone" placeholder="Phone No." value={formData.phone} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" name="country" placeholder="Country" value={formData.country} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />

          <button
            type="submit"
            onClick={handleOnClick}
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserReg;
