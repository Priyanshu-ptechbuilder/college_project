import React from "react";
import { NavLink } from "react-router-dom";
import {useAuth} from '../../../../backend/context/authContext'
import {
  FaTachometerAlt,
  FaUsers,
  FaBuilding,
  FaRegCalendarAlt,
  FaRegClock,
  FaCog,
} from "react-icons/fa";
import logo from "../../assets/logo2.png"; // adjust path as needed


const Sidebar = () => {
    const {user} = useAuth() 
  return (
    <div className="bg-gray-900 text-white h-screen fixed left-0 top-0 bottom-0 w-64 z-40 shadow-2xl border-r border-gray-800">
      {/* Sidebar Header */}
      <div className="bg-gradient-to-r from-teal-500 to-cyan-400 h-16 flex items-center justify-center shadow-md">
        <div className="from-teal-600 to-cyan-400 h-16 shadow-md flex items-center justify-center">
                  <div className="flex items-center ">
                    <img
                      src={logo}
                      alt="logo"
                      className="h-20 w-20 object-contain drop-shadow-xl rounded-lg"
                    />
                    <h3 className="text-3xl font-extrabold tracking-wide text-white drop-shadow-xl">
                      Staff <span className="text-white/90">MS</span>
                    </h3>
                  </div>
                </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 mt-6 space-y-2">
        <NavLink
          to="/employee-dashboard"
          className={({ isActive }) =>
            `flex items-center space-x-4 py-3 px-4 rounded-xl transition-all duration-300 transform ${
              isActive
                ? "bg-gradient-to-r from-teal-500 to-cyan-400 shadow-lg scale-105 ring-2 ring-teal-400"
                : "hover:bg-gradient-to-r hover:from-teal-600 hover:to-cyan-500 hover:scale-105"
            }`
          }
          end
        >
          <FaTachometerAlt className="text-lg text-white hover:scale-110 transition-transform duration-300" />
          <span className="font-semibold text-white">Dashboard</span>
        </NavLink>

        <NavLink
          to={`/employee-dashboard/profile/${user._id}`}
          className={({ isActive }) =>
            `flex items-center space-x-4 py-3 px-4 rounded-xl transition-all duration-300 transform ${
              isActive
                ? "bg-gradient-to-r from-teal-500 to-cyan-500 shadow-lg scale-105 ring-2 ring-pink-400"
                : "hover:bg-gradient-to-r hover:from-teal-600 hover:to-cyan-500 hover:scale-105"
            }`
          }
          end
        >
          <FaUsers className="text-lg text-white hover:scale-110 transition-transform duration-300" />
          <span className="font-semibold text-white">My Profile</span>
        </NavLink>

        <NavLink
          to="/employee-dashboard/leaves"
          className={({ isActive }) =>
            `flex items-center space-x-4 py-3 px-4 rounded-xl transition-all duration-300 transform ${
            isActive
                ? "bg-gradient-to-r from-team-500 to-cyan-500 shadow-lg scale-105 ring-2 ring-pink-400"
                : "hover:bg-gradient-to-r hover:from-teal-600 hover:to-cyan-500 hover:scale-105"
            }`
          }
          end
        >
          <FaBuilding className="text-lg text-white hover:scale-110 transition-transform duration-300" />
          <span className="font-semibold text-white">Leaves</span>
        </NavLink>

        {/* <NavLink
          to="/employee-dashboard/Salary"
          className={({
            isActive,
          }) => `flex items-center space-x-4 py-3 px-4 rounded-xl transition-all duration-300 transform
          ${
            isActive
                ? "bg-gradient-to-r from-teal-500 to-cyan-500 shadow-lg scale-105 ring-2 ring-pink-400"
                : "hover:bg-gradient-to-r hover:from-teal-600 hover:to-cyan-500 hover:scale-105"
          }`}
          end
        >
          <FaRegCalendarAlt className="text-lg text-white hover:scale-110 transition-transform duration-300" />
          <span className="font-semibold text-white">Salary</span>
        </NavLink> */}

        <NavLink
          to="/employee-dashboard/attendance"
          className={({ isActive }) =>
            `flex items-center space-x-4 py-3 px-4 rounded-xl transition-all duration-300 transform ${
             isActive
                ? "bg-gradient-to-r from-teal-500 to-cyan-500 shadow-lg scale-105 ring-2 ring-pink-400"
                : "hover:bg-gradient-to-r hover:from-teal-600 hover:to-cyan-500 hover:scale-105"
            }`
          }
          end
        >
          <FaRegClock className="text-lg text-white hover:scale-110 transition-transform duration-300" />
          <span className="font-semibold text-white">Attendance</span>
        </NavLink>

        <NavLink
          to="/employee-dashboard/settings"
          className={({ isActive }) =>
            `flex items-center space-x-4 py-3 px-4 rounded-xl transition-all duration-300 transform ${
              isActive
                ? "bg-gradient-to-r from-teal-500 to-cyan-500 shadow-lg scale-105 ring-2 ring-pink-400"
                : "hover:bg-gradient-to-r hover:from-teal-600 hover:to-cyan-500 hover:scale-105"
            }`
          }
          end
        >
          <FaCog className="text-lg text-white hover:scale-110 transition-transform duration-300" />
          <span className="font-semibold text-white">Settings</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
