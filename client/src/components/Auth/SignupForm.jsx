import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import myimage from "../../assets/images/signup2.jpg";
import Logo from "../../assets/images/logo3.png";
import axios from "axios";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const SignupForm = () => {
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      await axios.post(`${import.meta.env.VITE_HTTP_BACKEND}/auth/signup`, {
        email,
        password,
        role,
      });

      // Navigate to VerifyEmail and pass the email
      navigate("/verifyemail", { state: { email } });
    } catch (err) {
      if (err.response?.status === 409) {
        alert("User already exists");
      } else {
        alert(err.response?.data?.message || "Something went wrong");
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row w-full h-screen ">
      {/* Left Side - Form */}
      <div className="bg-[#F8F8F8] w-full md:w-1/2 flex flex-col items-center justify-center py-6 px-6 sm:px-12 md:px-16 overflow-y-auto">
        {/* Logo + Title */}
        <div className="flex flex-col items-center w-full max-w-md ">
          <div className="w-max mb-2">
            <img
              src={Logo}
              alt="Logo"
              className="w-full max-w-[160px] sm:max-w-[180px] md:max-w-[200px] object-contain"
            />
          </div>
        </div>

        {/* Form */}
        <div className="flex flex-col w-full max-w-md">
          <form
            className="flex flex-col w-full mt-6 space-y-4 sm:space-y-5"
            onSubmit={handleSubmit}
          >
            {/* Role Dropdown */}
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm font-poppins text-[#030303] mb-2">
                Select Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm sm:text-base text-[#636364] focus:outline-none focus:ring-2 focus:ring-black"
              >
                <option value="">Choose an option</option>
                <option value="ARTIST">Artist</option>
                <option value="CLIENT">Client</option>
                <option value="COORDINATOR">Coordinator</option>
              </select>
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="text-xs sm:text-sm font-poppins text-[#030303] mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="text-[#636364] border border-gray-300 rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-black w-full"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col relative">
              <label className="text-xs sm:text-sm font-poppins text-[#030303] mb-2">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-black w-full"
              />
              <span
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-[42px] z-[10] cursor-pointer"
              >
                {showPassword ? (
                  <AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />
                ) : (
                  <AiOutlineEye fontSize={24} fill="#AFB2BF" />
                )}
              </span>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col relative">
              <label className="text-xs sm:text-sm font-poppins text-[#030303] mb-2">
                Confirm Password
              </label>
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-black w-full"
              />
              <span
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-3 top-[42px] z-[10] cursor-pointer"
              >
                {showConfirmPassword ? (
                  <AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />
                ) : (
                  <AiOutlineEye fontSize={24} fill="#AFB2BF" />
                )}
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-[#d72d18] text-white rounded-lg py-2 text-sm sm:text-base font-poppins hover:bg-gray-800 transition-colors"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>

      {/* Right Side - Image */}
      <div
        className="w-full md:w-1/2 h-64 sm:h-80 md:h-auto flex-shrink-0 bg-center bg-no-repeat bg-cover"
        style={{ backgroundImage: `url(${myimage})` }}
      ></div>
    </div>
  );
};

export default SignupForm;
