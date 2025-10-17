import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../../../common/Sidebar";
import axios from "axios";

const USER_AVATAR = "/avatar.png";
const RED = "#D92819";
const NAVBAR_HEIGHT = 54; // thinner navbar (was 56)

export default function BankingInfo() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialData = location.state?.formData || {};

  const [bankData, setBankData] = useState({
    upiNumber: "",
    bankAccount: "",
    IFSCcode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBankData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${import.meta.env.VITE_HTTP_BACKEND}/api/payments`, bankData);
      alert("Form submitted successfully ");
      navigate("/artist-dashboard");
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Invalid Credentials");
      } else {
        alert(err.response?.data?.message || "Something went wrong");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3F4]">
      {/* Fixed Top Navbar (thinner) */}
      <nav
        className="fixed top-0 left-0 right-0 z-40 bg-white border-b"
        style={{ borderColor: "#E5E5E5", height: NAVBAR_HEIGHT }}
      >
        <div className="mx-auto max-w-7xl h-full px-5 flex items-center justify-between">
          <div
            className="select-none"
            style={{
              color: RED,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontWeight: 900,
              fontSize: "1.35rem", // slightly smaller to fit 54px bar
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              cursor: "pointer",
              lineHeight: 1,
            }}
            onClick={() => navigate("/")}
          >
            QALAKAAR
          </div>

          <div className="flex items-center gap-4">
            {[
              { label: "Dashboard", to: "/dashboard" },
              { label: "Events", to: "/events" },
              { label: "Artists", to: "/artists" },
              { label: "Coordinators", to: "/coordinators" },
              { label: "Issues", to: "/issues" },
            ].map((item) => {
              const active = location.pathname.startsWith(item.to);
              return (
                <button
                  key={item.label}
                  onClick={() => navigate(item.to)}
                  className="relative text-[13px]"
                  style={{
                    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                    fontWeight: 500,
                    color: active ? RED : "#161A1D",
                    lineHeight: 1,
                  }}
                >
                  {item.label}
                  <span
                    className="absolute left-0 right-0 -bottom-1 mx-auto"
                    style={{
                      height: 2,
                      background: active ? RED : "transparent",
                      width: active ? "100%" : 0,
                      transition: "width 180ms ease",
                    }}
                  />
                </button>
              );
            })}
            <button onClick={() => navigate("/profile")} className="shrink-0" title="Profile">
              <img
                src={USER_AVATAR}
                alt="avatar"
                style={{
                  height: 26, // scaled for thinner bar
                  width: 26,
                  borderRadius: "50%",
                  border: `2px solid ${RED}`,
                  objectFit: "cover",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar directly under the thinner navbar */}
      <div style={{ paddingTop: NAVBAR_HEIGHT }}>
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="px-4" style={{ paddingTop: 0, paddingBottom: "0.9rem" }}>
        <div className="mx-auto max-w-[720px]">
          {/* Heading slightly lifted and spaced from card */}
          <h1
            className="text-center select-none"
            style={{
              marginTop: "-0.8rem",
              marginBottom: "0.9rem",
              color: RED,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontWeight: 900,
              fontSize: "2rem",
              letterSpacing: "0.6px",
              textTransform: "uppercase",
            }}
          >
            Banking Details
          </h1>

          {/* Card */}
          <section
            className="bg-white shadow-xl mx-auto"
            style={{
              marginTop: "0px",
              borderRadius: 16,
              boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
              padding: "1.6rem 2.2rem",
              animation: "fadeIn 200ms ease",
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* UPI ID (required) */}
                <Field
                  label="UPI ID"
                  name="upiNumber"
                  placeholder="yourname@upi"
                  value={bankData.upiNumber}
                  onChange={handleChange}
                  required
                />

                {/* Account Number */}
                <Field
                  label="Account Number"
                  name="bankAccount"
                  placeholder="Enter account number"
                  value={bankData.bankAccount}
                  onChange={handleChange}
                  required
                />

                {/* IFSC Code */}
                <Field
                  label="IFSC Code"
                  name="IFSCcode"
                  placeholder="e.g. HDFC0000123"
                  value={bankData.IFSCcode}
                  onChange={handleChange}
                  required
                />
              </div>

              <p className="text-[12px] text-gray-500 text-center">
                All payment information is encrypted and securely verified by QALAKAAR’s financial partner.
              </p>

              <div className="flex justify-between items-center pt-1">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  style={secondaryButtonStyle}
                >
                  BACK TO ARTIST DETAILS
                </button>
                <button
                  type="submit"
                  style={primaryButtonStyle}
                >
                  SUBMIT & COMPLETE ONBOARDING
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        input::placeholder { color: rgba(75, 67, 66, 0.55); }
        input::-webkit-input-placeholder { color: rgba(75, 67, 66, 0.55); }
        input::-moz-placeholder { color: rgba(75, 67, 66, 0.55); }
        input:-ms-input-placeholder { color: rgba(75, 67, 66, 0.55); }
        input::-ms-input-placeholder { color: rgba(75, 67, 66, 0.55); }

        input:focus, select:focus {
          outline: none;
          box-shadow: 0 0 0 3px ${RED}22;
          border-color: ${RED} !important;
        }
      `}</style>
    </div>
  );
}

/* Reusable input field */
function Field({ label, name, value, onChange, placeholder, type = "text", required }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm" style={labelStyle}>{label}</label>
      <input
        type={type}
        name={name}
        value={value ?? ""}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full"
        style={inputStyle}
      />
    </div>
  );
}

/* Shared styles */
const inputStyle = {
  background: "#FFFFFF",
  border: "1px solid #D3D3D3",
  borderRadius: 8,
  height: 48,
  padding: "0.75rem 1rem",
  outline: "none",
  transition: "box-shadow 160ms ease, border-color 160ms ease",
  fontSize: 14,
};

const labelStyle = {
  color: "#161A1D",
  fontWeight: 500,
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
};

const primaryButtonStyle = {
  background: RED,
  color: "#FFFFFF",
  border: "none",
  borderRadius: 8,
  padding: "0.75rem 1.5rem",
  fontWeight: 700,
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  fontSize: 14,
  boxShadow: "0 1px 0 rgba(0,0,0,0.05)",
  transition: "transform 120ms ease, box-shadow 160ms ease",
};

const secondaryButtonStyle = {
  background: "#FFFFFF",
  color: "#161A1D",
  border: `1px solid ${RED}`,
  borderRadius: 8,
  padding: "0.75rem 1.5rem",
  fontWeight: 700,
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  fontSize: 14,
};





