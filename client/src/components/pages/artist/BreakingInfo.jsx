import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from '../../../common/Sidebar';
import axios from 'axios';

export default function BankingInfo() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialData = location.state?.formData || {};

  const [bankData, setBankData] = useState({
    upiNumber: '',
    Bankacount: '',
    IFSCcode: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBankData({
      ...bankData,
      [name]: value,
    });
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
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex justify-center items-start p-6">
        <div className="w-full max-w-2xl bg-white shadow-md rounded-md border border-red-600 p-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center text-red-600">
            Banking / Payment Information
          </h2>

          <form className="space-y-3" onSubmit={handleSubmit}>
            {/* UPI */}
            <label className="block text-sm md:text-base">
              <span className="font-medium text-black">UPI Number *</span>
              <input
                type="text"
                name="upiNumber"
                required
                onChange={handleChange}
                className="mt-1 block w-full p-1.5 border border-red-400 rounded-md text-sm"
                placeholder="yourname@upi"
              />
            </label>

            {/* Bank Account */}
            <label className="block text-sm md:text-base">
              <span className="font-medium text-black">Bank Account Number *</span>
              <input
                type="text"
                name="bankAccount"
                required
                onChange={handleChange}
                className="mt-1 block w-full p-1.5 border border-red-400 rounded-md text-sm"
                placeholder="Your bank account number"
              />
            </label>

            {/* IFSC */}
            <label className="block text-sm md:text-base">
              <span className="font-medium text-black">IFSC Code *</span>
              <input
                type="text"
                name="IFSCcode"
                required
                onChange={handleChange}
                className="mt-1 block w-full p-1.5 border border-red-400 rounded-md text-sm"
                placeholder="Bank IFSC Code (e.g. HDFC0000123)"
              />
            </label>

            {/* Back + Submit buttons */}
            <div className="flex justify-between items-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="w-1/2 bg-gray-300 text-gray-800 p-2.5 rounded-md hover:bg-gray-400 font-semibold text-sm"
              >
                ← Back
              </button>
              <button
                type="submit"
                className="w-1/2 bg-red-600 text-white p-2.5 rounded-md hover:bg-red-700 font-semibold text-sm"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
