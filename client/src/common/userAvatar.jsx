import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const UserAvatar = ({ size = 40 }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const avatar = localStorage.getItem("image");
  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");

  const toggleDropdown = () => setOpen((prev) => !prev);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/signin");
  };

  return (
    <div className="relative">
      <img
        src={
          avatar || `https://api.dicebear.com/5.x/initials/svg?seed=${email}`
        }
        alt="avatar"
        className="rounded-full cursor-pointer"
        style={{ width: size, height: size }}
        onClick={toggleDropdown}
      />
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg z-50">
          <div className="p-3 border-b">
            <p className="text-sm text-gray-600">{email}</p>
            <p className="text-sm text-gray-500">{role}</p>
          </div>
          <button
            className="bg-[#d72d18] text-white rounded-lg py-1 px-4 text-sm sm:text-base font-poppins hover:bg-gray-800 transition-colors block mx-auto"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserAvatar;
