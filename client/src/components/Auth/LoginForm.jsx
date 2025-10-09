import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import myimage from "../../assets/images/signup2.jpg";
import Logo from "../../assets/images/logo3.png";
import axios from "axios";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_HTTP_BACKEND}/auth/signin`,
        { email, password }
      );
       console.log(" Login response:", res.data);
       console.log(" Role received:", res.data.role);
     
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("email", res.data.email);
       localStorage.setItem("image", res.data.image);


      alert("Logged in successfully");

      
      switch (res.data.role) {
        case "ARTIST":
          navigate("/artist-dashboard");
          break;
        case "CLIENT":
          navigate("/client-dashboard");
          break;
        case "COORDINATOR":
          navigate("/coordinator-dashboard");
          break;
          case "ADMIN":
          navigate("/admin-dashboard");
          break;
        default:
          navigate("/");
          break;
      }
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Invalid Credentials");
      } else {
        alert(err.response?.data?.message || "Something went wrong");
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen">
      {/* Left Side - Form */}
      <div className="bg-[#F8F8F8] w-full md:w-1/2 flex flex-col items-center justify-center py-6 px-6 sm:px-12 md:px-16 overflow-y-auto">
        {/* Logo + Title */}
        <div className="flex flex-col items-center w-full max-w-md mb-6">
          <div className="w-max mb-4">
            <img
              src={Logo}
              alt="Logo"
              className="w-full max-w-[140px] sm:max-w-[180px] md:max-w-[200px] object-contain"
            />
          </div>
          <h1 className="text-[#030303] tracking-[2px] text-2xl sm:text-3xl md:text-3xl font-poppins font-semibold text-center">
            WELCOME BACK
          </h1>
        </div>

        {/* Form */}
        <div className="flex flex-col w-full max-w-md">
          <form
            className="flex flex-col w-full mt-6 space-y-4 sm:space-y-5"
            onSubmit={handleSubmit}
          >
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

            {/* Checkbox + Forgot Password */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
              <div className="flex items-center mb-2 sm:mb-0">
                <input
                  id="remember-me"
                  type="checkbox"
                  className="w-4 h-4 text-black bg-gray-100 border-gray-300 rounded focus:ring-2 focus:ring-black"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-2 text-sm font-medium text-gray-700"
                >
                  Remember me
                </label>
              </div>

              <Link
                to="/forgot-password"
                className="text-sm font-medium text-[#030303] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-[#d72d18] text-white rounded-lg py-2 text-sm sm:text-base font-poppins hover:bg-gray-800 transition-colors"
            >
              Sign In
            </button>
          </form>

          {/* Footer */}
          <p className="text-[#636364] text-xs sm:text-sm mt-6 font-poppins text-center px-2">
            Don't have an account?{" "}
            <Link to="/signup" className="text-[#d72d18] hover:underline">
              Sign Up for free
            </Link>
          </p>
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

export default LoginForm;
