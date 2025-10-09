import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from '../../../common/Sidebar';
import axios from "axios";
import AnimatedBackground from './AnimatedBackground';

export default function OnboardingForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, onboarding, fromAdmin } = location.state || {};

  const [formData, setFormData] = useState({
    email: '',
    name: '',
    phone: '',
    location: '',
    profile: '',
    genre: '',
    skills: '',
    portfolio: null,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && onboarding) {
      setFormData({
        email: onboarding?.email || user.email || '',
        name: onboarding.name || '',
        phone: onboarding.phone || '',
        location: onboarding.location || '',
        profile: onboarding.profile || '',
        genre: onboarding.genre || '',
        skills: onboarding.skills || '',
        portfolio: null,
      });
    }
  }, [user, onboarding]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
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
        navigate('/bankinginfo', { state: { formData } });
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message || "Something went wrong");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>

      <div className="flex min-h-screen bg-[#E5383B]">
        <Sidebar />
        <div className="flex-grow flex items-center justify-center py-12 px-4">
          <div className="bg-white shadow-xl rounded-xl border border-gray-200 w-full max-w-4xl p-8">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">
              {fromAdmin ? `Edit Onboarding of ${formData.name || "User"}` : "ONBOARDING FORM"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Details Section */}
              <div>
                <h3 className="text-gray-600 font-medium mb-3">Personal Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} required className="border border-gray-300 rounded-md p-2 text-sm w-full" />
                  <input type="text" name="location" placeholder="Enter your location" value={formData.location} onChange={handleChange} required className="border border-gray-300 rounded-md p-2 text-sm w-full" />
                  <input type="email" name="email" placeholder="Enter your email" value={formData.email} readOnly className="border border-gray-300 rounded-md p-2 text-sm w-full bg-gray-100" />
                  <input type="tel" name="phone" placeholder="Enter phone number" value={formData.phone} onChange={handleChange} required className="border border-gray-300 rounded-md p-2 text-sm w-full" />
                  <input type="text" name="profile" placeholder="Enter your profile" value={formData.profile} onChange={handleChange} required className="border border-gray-300 rounded-md p-2 text-sm w-full" />
                  <select name="genre" value={formData.genre} onChange={handleChange} required className="border border-gray-300 rounded-md p-2 text-sm bg-white w-full">
                    <option value="">Select genre</option>
                    <option value="Pop">Pop</option>
                    <option value="Classical">Classical</option>
                    <option value="Jazz">Jazz</option>
                    <option value="Rock">Rock</option>
                    <option value="Hip-Hop">Hip-Hop</option>
                    <option value="Folk">Folk</option>
                    <option value="Electronic">Electronic</option>
                    <option value="Other">Other</option>
                  </select>
                  <input type="text" name="skills" placeholder="Enter your skills" value={formData.skills} onChange={handleChange} required className="border border-gray-300 rounded-md p-2 text-sm w-full" />
                  <input type="file" name="portfolio" accept="video/*" onChange={handleChange} className="border border-gray-300 rounded-md p-2 text-sm w-full" />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#E5383B] text-white px-8 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition w-full md:w-40 mx-auto block"
                >
                  {loading ? "Processing..." : fromAdmin ? "Update" : "Next →"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
