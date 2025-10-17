import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from '../../../common/Sidebar';
import axios from "axios";

// Top-right logo (as provided)
const QALAKAAR_LOGO_SRC = "https://drive.google.com/uc?export=view&id=1sd8EJtj2_ANovf-2db8OMdVY2ZQo36jx";

export default function CoordinatorOnboardingForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, onboarding, fromAdmin } = location.state || {};

  // Coordinator fields
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    phone: "",
    altPhone: "",
    email: "",
    languages: "",
    skills: [], // multi-select
    location: "",
    aadhaarFile: null,
    photoFile: null,
  });

  const [loading, setLoading] = useState(false);

  // Pre-fill if available
  useEffect(() => {
    if (user || onboarding) {
      setFormData((prev) => ({
        ...prev,
        email: onboarding?.email || user?.email || prev.email || "",
        fullName: onboarding?.name || prev.fullName,
        phone: onboarding?.phone || prev.phone,
        location: onboarding?.location || prev.location,
      }));
    }
  }, [user, onboarding]);

  // Multi-select options
  const SKILL_OPTIONS = [
    "Event Coordination",
    "Artist Management / Hospitality",
    "Technical Support (Sound/Stage)",
    "Photography / Videography",
    "Content Creation / Social Media",
    "Communication & People Management",
    "Crisis Management / Troubleshooting",
    "Others",
  ];

  const handleChange = (e) => {
    const { name, value, files, type, selectedOptions } = e.target;

    // File inputs
    if (files) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
      return;
    }

    // Multi-select for skills
    if (name === "skills" && type === "select-multiple") {
      const vals = Array.from(selectedOptions).map((opt) => opt.value);
      setFormData((prev) => ({ ...prev, skills: vals }));
      return;
    }

    // Plain inputs
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          if (Array.isArray(value)) {
            value.forEach((v) => form.append(`${key}[]`, v));
          } else {
            form.append(key, value);
          }
        }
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
            // Send this data forward to banking page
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
    <div className="relative min-h-screen bg-[#E5383B]">
      {/* Subtle depth */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,white_0,transparent_25%),radial-gradient(circle_at_80%_30%,white_0,transparent_20%)]" />
      </div>

      <div className="relative z-10 flex">
        <Sidebar />

        {/* Centered desktop-first card */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
          <section
            className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 overflow-hidden"
          >
            {/* Stepper Header (active: step 1) */}
            <header className="relative flex items-start gap-6 px-6 sm:px-10 pt-6 pb-4 border-b border-gray-100">
              <ol className="flex items-center gap-6 text-sm font-medium text-gray-400">
                {[
                  { n: 1, label: "Personal Details" },
                  { n: 2, label: "Banking Info" },
                  { n: 3, label: "Review & Submit" },
                ].map((s, idx) => {
                  const isActive = idx === 0;
                  return (
                    <li key={s.n} className="flex items-center gap-3">
                      <span
                        className={[
                          "inline-flex h-6 w-6 items-center justify-center text-xs font-bold ring-1 rounded-md",
                          isActive
                            ? "bg-[#E5383B] text-white ring-[#E5383B]"
                            : "bg-gray-100 text-gray-500 ring-gray-200",
                        ].join(" ")}
                      >
                        {s.n}
                      </span>
                      <span className={isActive ? "text-[#E5383B]" : ""}>{s.label}</span>
                      {idx < 2 && (
                        <span className="mx-2 h-px w-10 bg-gray-200 hidden sm:inline-block" />
                      )}
                    </li>
                  );
                })}
              </ol>

              {/* Qalakaar logo on right */}
              <div className="ml-auto hidden md:flex items-center pr-2">
                <img
                  src={QALAKAAR_LOGO_SRC}
                  alt="Qalakaar logo"
                  className="h-10 w-10 object-contain"
                />
              </div>
            </header>

            {/* Inner card with soft shadow */}
            <div className="px-6 sm:px-10 py-6">
              <div className="border border-gray-100 bg-white shadow-sm p-5 sm:p-6 rounded-xl">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">
                  Please enter the following information
                </h3>

                <form onSubmit={handleSubmit}>
                  {/* Coordinator Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Full Name / Legal Name */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-gray-600">
                        Full Name / Legal Name
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Enter your full/legal name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition rounded-md focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/20"
                      />
                    </div>

                    {/* Date of Birth */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-gray-600">
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition rounded-md focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/20"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-gray-600">Email</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none rounded-md focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/20"
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-gray-600">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition rounded-md focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/20"
                      />
                    </div>

                    {/* Alternate Phone Number */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-gray-600">
                        Alternate Phone Number
                      </label>
                      <input
                        type="tel"
                        name="altPhone"
                        placeholder="Enter alternate phone"
                        value={formData.altPhone}
                        onChange={handleChange}
                        className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition rounded-md focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/20"
                      />
                    </div>

                    {/* Languages Known */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-gray-600">
                        Languages Known
                      </label>
                      <input
                        type="text"
                        name="languages"
                        placeholder="e.g., English, Hindi, Marathi"
                        value={formData.languages}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition rounded-md focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/20"
                      />
                    </div>

                    {/* Skill Sets (multi-select) */}
                    <div className="flex flex-col gap-1 md:col-span-3">
                      <label className="text-xs font-medium text-gray-600">
                        Skill Sets
                      </label>
                      <select
                        multiple
                        name="skills"
                        value={formData.skills}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition rounded-md focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/20"
                        style={{ minHeight: 120 }}
                      >
                        {SKILL_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <p className="text-xs text-gray-500 mt-1">
                        Hold Ctrl (Windows) or Cmd (Mac) to select multiple.
                      </p>
                    </div>

                    {/* Location */}
                    <div className="flex flex-col gap-1 md:col-span-3">
                      <label className="text-xs font-medium text-gray-600">Location</label>
                      <input
                        type="text"
                        name="location"
                        placeholder="Enter your location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition rounded-md focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/20"
                      />
                    </div>

                    {/* Aadhaar Upload */}
                    <div className="flex flex-col gap-1 md:col-span-3">
                      <label className="text-xs font-medium text-gray-600">
                        Aadhaar Card Upload
                      </label>
                      <input
                        type="file"
                        name="aadhaarFile"
                        accept="image/*,application/pdf"
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition rounded-md file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm file:text-gray-700 hover:file:bg-gray-200 focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/20"
                      />
                    </div>

                    {/* Recent Picture Upload */}
                    <div className="flex flex-col gap-1 md:col-span-3">
                      <label className="text-xs font-medium text-gray-600">
                        Recent Picture Upload
                      </label>
                      <input
                        type="file"
                        name="photoFile"
                        accept="image/*"
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition rounded-md file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm file:text-gray-700 hover:file:bg-gray-200 focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/20"
                      />
                    </div>
                  </div>

                  {/* Continue */}
                  <div className="mt-6 flex items-center justify-end">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md py-2 px-4 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5383B] focus-visible:ring-offset-2 disabled:opacity-60"
                    >
                      {loading ? "Processing..." : fromAdmin ? "Update" : "Continue →"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
