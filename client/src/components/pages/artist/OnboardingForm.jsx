import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "../../../common/Sidebar";
import axios from "axios";

const USER_AVATAR = "/avatar.png"; // circle avatar in /public
const RED = "#D92819";

export default function OnboardingForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, onboarding, fromAdmin } = location.state || {};

  const [formData, setFormData] = useState({
    email: "",
    name: "",
    phone: "",
    location: "",
    profile: "",
    genre: "",
    skills: "",
    portfolio: null,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && onboarding) {
      setFormData({
        email: onboarding?.email || user.email || "",
        name: onboarding.name || "",
        phone: onboarding.phone || "",
        location: onboarding.location || "",
        profile: onboarding.profile || "",
        genre: onboarding.genre || "",
        skills: onboarding.skills || "",
        portfolio: null,
      });
    }
  }, [user, onboarding]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null) form.append(key, value);
      });

      const token = localStorage.getItem("token");
      if (!token) throw new Error("You must be logged in to submit onboarding.");

      if (fromAdmin && onboarding?.id) {
        await axios.put(
          `${import.meta.env.VITE_HTTP_BACKEND}/api/onboarding/${onboarding.id}`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Onboarding updated successfully ✅");
        navigate("/adminform");
      } else {
        await axios.post(
          `${import.meta.env.VITE_HTTP_BACKEND}/api/onboarding`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Form submitted successfully ✅");
        navigate("/bankinginfo", { state: { formData } });
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message || "Something went wrong");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3F4]">
      {/* Thinner Fixed Top Navbar (54px) */}
      <nav
        className="fixed top-0 left-0 right-0 z-40 bg-white border-b"
        style={{ borderColor: "#E5E5E5", height: 54 }}
      >
        <div className="mx-auto max-w-7xl h-full px-5 flex items-center justify-between">
          {/* Logo */}
          <div
            className="select-none"
            style={{
              color: RED,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontWeight: 900,
              fontSize: "1.35rem",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              cursor: "pointer",
              lineHeight: 1,
            }}
            onClick={() => navigate("/")}
          >
            QALAKAAR
          </div>

          {/* Nav links + Avatar */}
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
                  height: 26,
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

      {/* Offset to match 54px navbar */}
      <main className="pt-[56px] pb-6 px-4">
        <div className="mx-auto max-w-[720px]">
          {/* Title */}
          <h1
            className="text-center mb-5 select-none"
            style={{
              color: RED,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontWeight: 900,
              fontSize: "2rem",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              lineHeight: 1.1,
            }}
          >
            Artist Onboarding
          </h1>

          {/* Card */}
          <section
            className="bg-white shadow-xl mx-auto"
            style={{
              borderRadius: 16,
              boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
              padding: "1.2rem 1.6rem",
              animation: "fadeIn 240ms ease",
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Two-column Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full Name */}
                <FormField
                  label="Full Name"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                {/* Music Profile / Social Handle */}
                <FormField
                  label="Music Profile / Social Media Handle"
                  name="profile"
                  placeholder="@yourhandle or link"
                  value={formData.profile}
                  onChange={handleChange}
                  required
                />

                {/* Email */}
                <FormField
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                {/* Phone */}
                <FormField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

                {/* Location */}
                <FormField
                  label="Location"
                  name="location"
                  placeholder="City, State or Region"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />

                {/* Primary Genre dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm" style={labelStyle}>Primary Genre</label>
                  <select
                    name="genre"
                    value={formData.genre}
                    onChange={handleChange}
                    required
                    style={selectStyle}
                  >
                    <option value="">Select genre</option>
                    <option value="Hindustani Classical">Hindustani Classical</option>
                    <option value="Carnatic Classical">Carnatic Classical</option>
                    <option value="Ghazal">Ghazal</option>
                    <option value="Sufi">Sufi</option>
                    <option value="Bollywood">Bollywood</option>
                    <option value="Pop">Pop</option>
                    <option value="Rock">Rock</option>
                    <option value="Jazz">Jazz</option>
                    <option value="Hip-Hop">Hip-Hop</option>
                    <option value="Folk">Folk</option>
                    <option value="Electronic">Electronic</option>
                    <option value="Fusion">Fusion</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Skills */}
                <FormField
                  label="Skills & Instruments"
                  name="skills"
                  placeholder="e.g. Sitar, Vocals, Music Production"
                  value={formData.skills}
                  onChange={handleChange}
                />
              </div>

              {/* Upload Zone (even smaller placeholder bar) */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm" style={labelStyle}>
                  Upload Portfolio
                </label>
                <label
                  htmlFor="portfolio"
                  className="cursor-pointer"
                  style={{
                    border: "1.25px dashed #D3D3D3",
                    borderRadius: 8,
                    padding: "0.32rem", // was 0.4rem (smaller)
                    display: "grid",
                    placeItems: "center",
                    transition: "border-color 160ms ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = RED)}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#D3D3D3")}
                >
                  <div className="text-center leading-tight">
                    <div
                      className="mx-auto mb-1"
                      style={{
                        width: 16,    // was 18
                        height: 16,
                        borderRadius: 6,
                        background: `${RED}22`,
                        display: "grid",
                        placeItems: "center",
                        color: RED,
                        fontWeight: 700,
                        fontSize: 10, // was 11
                        lineHeight: "10px",
                      }}
                    >
                      ⬆
                    </div>
                    <p
                      style={{
                        color: RED,
                        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                        fontWeight: 600,
                        fontSize: 10, // was 10.5
                      }}
                    >
                      Upload a file or drag and drop
                    </p>
                    <p style={{ color: "#4B4342", fontSize: 8.8 }}>
                      PDF, DOCX, MP3, WAV up to 10MB
                    </p>
                  </div>
                </label>
                <input
                  id="portfolio"
                  name="portfolio"
                  type="file"
                  accept=".pdf,.doc,.docx,.mp3,.wav,video/*"
                  onChange={handleChange}
                  className="hidden"
                />
              </div>

              {/* Buttons (compact) */}
              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  style={secondaryButtonStyle}
                >
                  SAVE & EXIT
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  style={primaryButtonStyle}
                >
                  {loading ? "Processing..." : "NEXT — BANKING DETAILS"}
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
        input:focus {
          outline: none;
          box-shadow: 0 0 0 3px ${RED}22;
          border-color: ${RED} !important;
        }
      `}</style>
    </div>
  );
}

/* Helper field component */
function FormField({ label, name, value, onChange, placeholder, type = "text", required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm" style={labelStyle}>
        {label}
      </label>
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

/* Styles */
const inputStyle = {
  background: "#FFFFFF",
  border: "1px solid #D3D3D3",
  borderRadius: 8,
  height: 42,
  padding: "0.5rem 0.75rem",
  outline: "none",
  transition: "box-shadow 160ms ease, border-color 160ms ease",
  fontSize: 13.5,
};

const selectStyle = {
  background: "#FFFFFF",
  border: "1px solid #D3D3D3",
  borderRadius: 8,
  height: 42,
  padding: "0.5rem 0.75rem",
  outline: "none",
  transition: "box-shadow 160ms ease, border-color 160ms ease",
  fontSize: 13.5,
  appearance: "none",
  backgroundImage:
    "linear-gradient(45deg, transparent 50%, #7a7a7a 50%), linear-gradient(135deg, #7a7a7a 50%, transparent 50%), linear-gradient(to right, transparent, transparent)",
  backgroundPosition: "calc(100% - 18px) calc(50% - 3px), calc(100% - 12px) calc(50% - 3px), 100% 0",
  backgroundSize: "6px 6px, 6px 6px, 2.5em 2.5em",
  backgroundRepeat: "no-repeat",
};

const labelStyle = {
  color: "#161A1D",
  fontWeight: 500,
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
};

const primaryButtonStyle = {
  background: "#D92819",
  color: "#FFFFFF",
  border: "none",
  borderRadius: 8,
  padding: "0.5rem 0.9rem",
  fontWeight: 700,
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  fontSize: 13,
  boxShadow: "0 1px 0 rgba(0,0,0,0.05)",
  transition: "transform 120ms ease, box-shadow 160ms ease",
};

const secondaryButtonStyle = {
  background: "#FFFFFF",
  color: "#161A1D",
  border: "1px solid #D92819",
  borderRadius: 8,
  padding: "0.5rem 0.9rem",
  fontWeight: 700,
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  fontSize: 13,
};







