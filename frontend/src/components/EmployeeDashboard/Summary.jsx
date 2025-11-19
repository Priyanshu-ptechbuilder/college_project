import React from "react";
import SummaryCard from "./ESummaryCard";
import {
  FaUser,
  FaCalendarCheck,
  FaHourglassHalf,
  FaMoneyBillWave,
  FaChartLine,
  FaTasks,
} from "react-icons/fa";
import { useAuth } from "../../../../backend/context/authContext";

const EmployeeSummary = () => {
  const { user } = useAuth();

  return (
    <div className="p-6">
      {/* Welcome Section */}
      <h3 className="text-3xl font-bold text-gray-800">Dashboard Overview</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <SummaryCard
          icon={<FaUser />}
          text="Welcome Back"
          number={user?.name ?? "Employee"}
          color="bg-teal-600"
        />
        <SummaryCard
          icon={<FaChartLine />}
          text="Performance Score"
          number={"87%"}
          color="bg-blue-600"
        />
        <SummaryCard
          icon={<FaMoneyBillWave />}
          text="Total Salary (This Month)"
          number={"₹50,000"}
          color="bg-green-600"
        />
      </div>

      {/* Leave Overview Section */}
      <div className="mt-12">
        <h4 className="text-center text-2xl font-bold">Leave Overview</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <SummaryCard
            icon={<FaCalendarCheck />}
            text="Leaves Taken"
            number={4}
            color="bg-teal-600"
          />
          <SummaryCard
            icon={<FaHourglassHalf />}
            text="Leaves Remaining"
            number={8}
            color="bg-yellow-600"
          />
          <SummaryCard
            icon={<FaTasks />}
            text="Projects Assigned"
            number={3}
            color="bg-purple-600"
          />
          <SummaryCard
            icon={<FaMoneyBillWave />}
            text="Bonuses Earned"
            number={"₹5,000"}
            color="bg-red-600"
          />
        </div>
      </div>
    </div>
  );
};

export default EmployeeSummary;
