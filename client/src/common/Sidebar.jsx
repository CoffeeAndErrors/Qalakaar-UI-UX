import React, { useState } from "react";
import menu_icon from "../assets/images/menu_icon.png";
import { Link, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); 

  const handleLogOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/signin");
  };

  // Role-based menus
  const menus = {
    ADMIN: [
      { to: "/admin-dashboard", label: "Dashboard" },
      { to: "/adminform", label: "User Management" },
      { to: "/all-issues", label: "All Issues" },
      { to: "/admin-issues", label: "Admin Issues" },
       { to: "/client_upcoming_shows", label: "Add Shows" },
         { to: "/onboarding_form", label: "onboarding management" },
    ],
    CLIENT: [
      { to: "/client-dashboard", label: "Dashboard" },
      { to: "/upcoming_shows", label: "Upcoming Shows" },
      { to: "/issues", label: "Issues/Tickets" },
    ],
    COORDINATOR: [
      { to: "/coordinator-dashboard", label: "Dashboard" },
      { to: "/all-issues", label: "All Issues" }, 
      { to: "/issues", label: "Issues/Tickets" },
      { to: "/upcoming_shows", label: "Upcoming Shows" },
      { to: "/client_upcoming_shows", label: "Add Shows" },
    ],
    ARTIST: [
      { to: "/artist-dashboard", label: "Dashboard" },
      { to: "/onboarding", label: "Details/Onboarding" },
      { to: "/checkin", label: "Check-in/Location" },
      { to: "/upcoming_shows", label: "Upcoming Shows" },
      { to: "/payments", label: "Payments" },
      { to: "/issues", label: "Issues/Tickets" },
    ],
  };

  // Pick the menu for the current role
  const roleMenus = menus[role] || [];

  return (
    <div
      className={` text-white inline-flex flex-col p-4 transition-all duration-300 ${
        extended ? "w-64 bg-[#d72d18]" : "w-16"
      }`}
    >
      {/* Menu Icon */}
      <div className={`mt-4 mb-4 ${extended ? "px-4" : "flex justify-center"}`}>
        <img
          onClick={() => setExtended((prev) => !prev)}
          className="w-8 h-8 cursor-pointer"
          src={menu_icon}
          alt="Menu Icon"
        />
      </div>

      {/* Sidebar Links */}
      {extended && (
        <div className="flex flex-col gap-4 text-[18px]">
          {roleMenus.map((item, index) => (
            <Link key={index} to={item.to}>
              <button className="w-full text-left px-4 py-2 rounded hover:bg-red-700 transition">
                {item.label}
              </button>
            </Link>
          ))}

          <Link to="/events">
            <button className="w-full text-left px-4 py-2 rounded hover:bg-red-700 transition">
             Events 
            </button>
          </Link>


          {/* Logout Button */}
          <button
            onClick={handleLogOut}
            className="w-full text-left px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
