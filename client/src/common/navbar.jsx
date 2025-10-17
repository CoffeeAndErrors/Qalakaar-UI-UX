import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import UserAvatar from "./userAvatar";
import menu_icon from "../assets/images/menu_icon.png";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [extended, setExtended] = useState(false);

  const navItems = [
    { label: "Home", to: "/artist-dashboard" },
    { label: "Payments", to: "/payments" },
    { label: "Issues", to: "/issues" },
  ];

  const role = localStorage.getItem("role");

  const handleLogOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/signin");
  };

  const menus = {
    ADMIN: [
      { to: "/admin-dashboard", label: "Dashboard" },
      { to: "/adminform", label: "User Management" },
      { to: "/all-issues", label: "All Issues" },
      { to: "/admin-issues", label: "Admin Issues" },
      { to: "/client_upcoming_shows", label: "Add Shows" },
      { to: "/onboarding_form", label: "Onboarding Management" },
      { to: "/payment", label: "Payment" },
    ],
    CLIENT: [
      { to: "/client-dashboard", label: "Dashboard" },
      { to: "/upcoming_shows", label: "Upcoming Shows" },
      { to: "/payment", label: "Payment" },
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
      { to: "/bankinginfo", label: "Payment Status" },
    ],
  };

  const roleMenus = menus[role] || [];

  return (
    <>
      {/* SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-full bg-[#F5F3F4]shadow-xl z-40 transform transition-transform duration-500 ease-in-out ${
          extended ? "translate-x-0" : "-translate-x-64"
        } w-64`}
      >
        <div className="pt-16 px-4 flex flex-col gap-3">
          {roleMenus.map((item, index) => (
            <Link key={index} to={item.to}>
              <button
                className="w-full text-left px-3 py-2 rounded hover:bg-red-100 transition text-[#D92819] font-medium"
                onClick={() => setExtended(false)}
              >
                {item.label}
              </button>
            </Link>
          ))}

          <Link to="/events">
            <button
              className="w-full text-left px-3 py-2 rounded hover:bg-red-100 transition text-[#D92819] font-medium"
              onClick={() => setExtended(false)}
            >
              Events
            </button>
          </Link>

          <button
            onClick={handleLogOut}
            className="w-full text-left px-3 py-2 rounded hover:bg-red-100 transition text-[#D92819] font-medium"
          >
            Logout
          </button>
        </div>
      </div>

      {/* FIXED MENU ICON */}
      <img
        onClick={() => setExtended((prev) => !prev)}
        className="w-8 h-8 cursor-pointer fixed top-3 left-4 z-[60]"
        src={menu_icon}
        alt="Menu"
      />

      {/* FIXED NAVBAR (does NOT move) */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F5F3F4] h-14 flex items-center justify-between px-5 ">
        <div className="flex items-center gap-3 relative">
          <div
            className="text-[#D92819] font-extrabold text-xl tracking-wide cursor-pointer select-none ml-12"
            onClick={() => navigate("/artist-dashboard")}
          >
            QALAKAAR
          </div>
        </div>

        <div className="flex items-center gap-6">
          {navItems.map((item) => {
            const active = location.pathname.startsWith(item.to);
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.to)}
                className={`hidden md:block text-sm font-semibold transition-colors ${
                  active ? "text-[#D92819]" : "text-gray-500 hover:text-[#D92819]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <UserAvatar size={36} />
        </div>
      </nav>

      {/* MAIN PAGE CONTENT (slides right) */}
      <div
        className={`pt-20 px-6 transform transition-transform duration-500 ease-in-out ${
          extended ? "translate-x-64" : "translate-x-0"
        }`}
      >
       
      </div>
    </>
  );
};

export default Navbar;