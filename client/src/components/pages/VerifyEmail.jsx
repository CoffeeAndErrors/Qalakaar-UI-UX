import { useState, useEffect } from "react";
import OtpInput from "react-otp-input";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { BiArrowBack } from "react-icons/bi";
import { RxCountdownTimer } from "react-icons/rx";
import myimage from "../../assets/images/signup2.jpg";
import Logo from "../../assets/images/logo3.png";
import axios from "axios";

function VerifyEmail() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";

  // If email is missing, redirect to signup
  useEffect(() => {
    if (!email) {
      alert("Email missing. Please signup again.");
      navigate("/signup");
    }
  }, [email, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${import.meta.env.VITE_HTTP_BACKEND}/auth/verify-otp`, {
        email,
        otp,
      });

      setLoading(false);
      alert(res.data.message);
      navigate("/signin");
    } catch (err) {
      setLoading(false);
      alert(err.response?.data?.message || "Failed to verify OTP");
    }
  };

  const handleResend = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_HTTP_BACKEND}/resend-otp`, { email });
      alert("OTP resent to your email 📧");
    } catch (err) {
      alert("Failed to resend OTP");
    }
  };

  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen">
      {/* Left Side - Form */}
      <div className="bg-[#F8F8F8] w-full md:w-1/2 flex flex-col items-center justify-center py-10 px-6 sm:px-12 md:px-16 overflow-y-auto">
        {/* Logo + Title */}
        <div className="flex flex-col items-center w-full max-w-md mb-8">
          <div className="w-max mb-4">
            <img
              src={Logo}
              alt="Logo"
              className="w-full max-w-[180px] sm:max-w-[220px] md:max-w-[280px] object-contain"
            />
          </div>

          <h1 className="text-[#030303] tracking-[2px] text-2xl sm:text-3xl md:text-4xl font-poppins font-semibold text-center">
            VERIFY EMAIL
          </h1>

          <p className="text-[#636364] text-xs sm:text-sm mt-3 sm:mt-4 tracking-[1.2px] font-poppins text-center px-2">
            A 6-digit verification code has been sent to your email. Please enter it below.
          </p>
        </div>

        {/* Form */}
        <div className="flex flex-col w-full max-w-md">
          {loading ? (
            <div className="flex justify-center items-center py-10">
              <div className="w-8 h-8 border-4 border-gray-300 border-t-[#d72d18] rounded-full animate-spin"></div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col w-full mt-6 space-y-4 sm:space-y-5"
            >
              <OtpInput
                value={otp}
                onChange={setOtp}
                numInputs={6}
                renderInput={(props) => (
                  <input
                    {...props}
                    placeholder="-"
                    style={{
                      boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                    }}
                    className="w-[48px] lg:w-[60px] border-0 bg-richblack-800 rounded-[0.5rem] text-richblack-5 aspect-square text-center focus:border-0 focus:outline-2 focus:outline-yellow-50"
                  />
                )}
                containerStyle={{
                  justifyContent: "space-between",
                  gap: "6px",
                }}
              />

              {/* Submit */}
              <button
                type="submit"
                className="bg-[#d72d18] text-white rounded-lg py-2 text-sm sm:text-base font-poppins hover:bg-gray-800 transition-colors mt-6"
              >
                Verify Email
              </button>
            </form>
          )}

          {/* Footer */}
          <div className="mt-6 flex items-center justify-between">
            <Link
              to="/signup"
              className="flex items-center gap-x-2 text-[#636364] hover:text-[#d72d18] transition-colors"
            >
              <BiArrowBack />
              <span className="font-poppins text-sm">Back to Signup</span>
            </Link>

            <button
              onClick={handleResend}
              className="flex items-center gap-x-2 text-[#636364] hover:text-[#d72d18] transition-colors"
            >
              <RxCountdownTimer />
              <span className="font-poppins text-sm">Resend</span>
            </button>
          </div>
        </div>
      </div>

      {/* Right Side - Image */}
      <div
        className="w-full md:w-1/2 h-64 sm:h-80 md:h-auto flex-shrink-0 bg-center bg-no-repeat bg-cover"
        style={{ backgroundImage: `url(${myimage})` }}
      ></div>
    </div>
  );
}

export default VerifyEmail;
