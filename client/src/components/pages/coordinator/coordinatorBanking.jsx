import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from '../../../common/Sidebar';
import axios from 'axios';

const QALAKAAR_LOGO_SRC = "/Screenshot-2025-09-17-135537.jpg";

export default function BankingInfo() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialData = location.state?.formData || {};

  const [bankData, setBankData] = useState({
    upiId: '',
    bankAccount: '',
    IFSCcode: '',
    chequeFile: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setBankData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setBankData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      Object.entries(bankData).forEach(([k, v]) => {
        if (v !== null && v !== undefined) form.append(k, v);
      });
      if (initialData?.email) form.append("email", initialData.email);

      await axios.post(`${import.meta.env.VITE_HTTP_BACKEND}/api/payments`, form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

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
    <div className="relative min-h-screen bg-[#E5383B]">
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,white_0,transparent_25%),radial-gradient(circle_at_70%_60%,white_0,transparent_20%)]" />
      </div>

      <div className="relative z-10 flex">
        <Sidebar />

        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10">
          <section
            className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl ring-1 ring-black/10 overflow-hidden flex"
          >
            <div className="flex-1 flex flex-col p-0 md:p-4 xl:p-8 justify-between">
              {/* Stepper Header */}
              <header className="flex items-center gap-4 px-6 pt-6 pb-2 border-b border-gray-100">
                <ol className="flex items-center gap-6 text-sm font-medium text-gray-400 w-full">
                  {[{ n: 1, label: "Personal Details" }, { n: 2, label: "Banking Info" }, { n: 3, label: "Review & Submit" }].map((s, idx) => {
                    const isActive = idx === 1;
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
                        {idx < 2 && <span className="mx-2 h-px w-10 bg-gray-200 hidden sm:inline-block" />}
                      </li>
                    );
                  })}
                </ol>
                {/* Logo */}
                <div className="ml-auto hidden md:flex items-center pr-2">
                  <img src={QALAKAAR_LOGO_SRC} alt="Qalakaar logo" className="h-10 w-10 object-contain" />
                </div>
              </header>

              {/* Main Form */}
              <form className="flex-1 flex flex-col justify-between bg-white p-6 md:p-8" onSubmit={handleSubmit}>
                <h2 className="text-lg md:text-xl font-semibold mb-6 text-black">
                  Coordinator Banking Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* UPI ID */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-black" htmlFor="upiId">
                      UPI ID
                    </label>
                    <input
                      id="upiId"
                      name="upiId"
                      type="text"
                      value={bankData.upiId}
                      onChange={handleChange}
                      className="w-full border border-gray-300 px-3 py-2 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-[#E5383B] transition"
                      placeholder="e.g. username@bank"
                    />
                  </div>

                  {/* Bank Account Number */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-black" htmlFor="bankAccount">
                      Bank Account Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="bankAccount"
                      name="bankAccount"
                      type="text"
                      required
                      value={bankData.bankAccount}
                      onChange={handleChange}
                      className="w-full border border-gray-300 px-3 py-2 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-[#E5383B] transition"
                      placeholder="Your bank account number"
                    />
                  </div>

                  {/* IFSC Code */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-black" htmlFor="IFSCcode">
                      IFSC Code <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="IFSCcode"
                      name="IFSCcode"
                      type="text"
                      required
                      value={bankData.IFSCcode}
                      onChange={handleChange}
                      className="w-full border border-gray-300 px-3 py-2 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-[#E5383B] transition"
                      placeholder="Bank IFSC Code (e.g. HDFC0000123)"
                    />
                  </div>

                  {/* Bank Cheque Upload */}
                  <div className="flex flex-col gap-1 sm:col-span-3">
                    <label className="text-sm font-medium text-black" htmlFor="chequeFile">
                      Bank Cheque (image/PDF)
                    </label>
                    <input
                      id="chequeFile"
                      name="chequeFile"
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={handleChange}
                      className="w-full border border-gray-300 px-3 py-2 text-sm rounded-md file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm file:text-gray-700 hover:file:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-[#E5383B]"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-2 mt-8">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center justify-center bg-gray-100 text-gray-800 font-semibold rounded-md py-1.5 px-3 text-sm border border-gray-200 hover:bg-gray-200 transition"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md py-1.5 px-3 text-sm transition"
                  >
                    Continue
                  </button>
                </div>
              </form>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
