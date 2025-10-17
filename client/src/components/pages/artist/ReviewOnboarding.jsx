import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../../../common/Sidebar";
import axios from "axios";

const QALAKAAR_LOGO_SRC = "/Screenshot-2025-09-17-135537.jpg";

export default function ReviewOnboarding() {
  const navigate = useNavigate();
  const location = useLocation();
  const formData = location.state?.formData || {};
  const bankData = location.state?.bankData || {};

  const handleSubmitAll = async () => {
    try {
      // If your backend requires a single payload, merge as needed:
      // await axios.post(`${import.meta.env.VITE_HTTP_BACKEND}/api/onboarding/submit`, { formData, bankData });
      alert("All details reviewed. Submitting...");
      navigate("/artist-dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Submission failed");
      console.error(err);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#E5383B]">
      {/* Background subtle depth */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,white_0,transparent_25%),radial-gradient(circle_at_80%_30%,white_0,transparent_20%)]" />
      </div>

      <div className="relative z-10 flex">
        <Sidebar />

        {/* Centered container */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
          {/* Outer shell: sharp border */}
          <section
            className="w-full max-w-6xl bg-white rounded-none shadow-2xl ring-1 ring-black/5 overflow-hidden"
            style={{ borderRadius: 0 }}
          >
            {/* Stepper Header */}
            <header className="relative flex items-start gap-6 px-6 sm:px-10 pt-6 pb-4 border-b border-gray-100">
              <ol className="flex items-center gap-6 text-sm font-medium text-gray-400">
                {[
                  { n: 1, label: "Personal Details" },
                  { n: 2, label: "Banking Info" },
                  { n: 3, label: "Review & Submit" },
                ].map((s, idx) => {
                  const isActive = idx === 2; // Review active
                  return (
                    <li key={s.n} className="flex items-center gap-3">
                      <span
                        className={[
                          "inline-flex h-6 w-6 items-center justify-center text-xs font-bold ring-1",
                          isActive
                            ? "bg-[#E5383B] text-white ring-[#E5383B]"
                            : "bg-gray-100 text-gray-500 ring-gray-200",
                        ].join(" ")}
                        style={{ borderRadius: 0 }}
                      >
                        {s.n}
                      </span>
                      <span className={isActive ? "text-[#E5383B]" : ""}>{s.label}</span>
                      {idx < 2 && <span className="mx-2 h-px w-10 bg-gray-200 hidden sm:inline-block" />}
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

            {/* Content */}
            <div className="px-6 sm:px-10 py-6">
              <div
                className="border border-gray-100 bg-white shadow-sm p-5 sm:p-6 rounded-none"
                style={{ borderRadius: 0 }}
              >
                <h3 className="text-sm font-semibold text-gray-700 mb-4">
                  Review your details
                </h3>

                {/* Personal Details */}
                <section className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-base font-semibold text-black">Personal Details</h4>
                    <button
                      onClick={() => navigate(-2)}
                      className="text-[#E5383B] text-sm font-semibold hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="p-3 border border-gray-200 rounded-none" style={{ borderRadius: 0 }}>
                      <p className="text-gray-500">Name</p>
                      <p className="text-black">{formData.name || "—"}</p>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-none" style={{ borderRadius: 0 }}>
                      <p className="text-gray-500">Location</p>
                      <p className="text-black">{formData.location || "—"}</p>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-none" style={{ borderRadius: 0 }}>
                      <p className="text-gray-500">Email</p>
                      <p className="text-black break-all">{formData.email || "—"}</p>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-none" style={{ borderRadius: 0 }}>
                      <p className="text-gray-500">Phone</p>
                      <p className="text-black">{formData.phone || "—"}</p>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-none" style={{ borderRadius: 0 }}>
                      <p className="text-gray-500">Profile</p>
                      <p className="text-black">{formData.profile || "—"}</p>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-none" style={{ borderRadius: 0 }}>
                      <p className="text-gray-500">Genre</p>
                      <p className="text-black">{formData.genre || "—"}</p>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-none md:col-span-3" style={{ borderRadius: 0 }}>
                      <p className="text-gray-500">Skills</p>
                      <p className="text-black">{formData.skills || "—"}</p>
                    </div>
                  </div>
                </section>

                {/* Banking Info */}
                <section className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-base font-semibold text-black">Banking Info</h4>
                    <button
                      onClick={() => navigate(-1)}
                      className="text-[#E5383B] text-sm font-semibold hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="p-3 border border-gray-200 rounded-none" style={{ borderRadius: 0 }}>
                      <p className="text-gray-500">UPI Number</p>
                      <p className="text-black break-all">{bankData.upiNumber || "—"}</p>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-none" style={{ borderRadius: 0 }}>
                      <p className="text-gray-500">Bank Account</p>
                      <p className="text-black break-all">{bankData.bankAccount || "—"}</p>
                    </div>
                    <div className="p-3 border border-gray-200 rounded-none" style={{ borderRadius: 0 }}>
                      <p className="text-gray-500">IFSC Code</p>
                      <p className="text-black break-all">{bankData.IFSCcode || "—"}</p>
                    </div>
                  </div>
                </section>

                {/* Submit */}
                <div className="flex justify-end">
                  <button
                    onClick={handleSubmitAll}
                    className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-semibold rounded-none py-2 px-4 text-sm transition"
                    style={{ borderRadius: 0 }}
                  >
                    Submit All
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
