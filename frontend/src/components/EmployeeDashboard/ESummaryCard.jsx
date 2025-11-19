import React from "react";
import PropTypes from "prop-types";

const SummaryCard = ({ icon, text, number, color = "bg-gray-800" }) => {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all duration-300 p-4">
      {/* Icon Section */}
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-lg ${color} text-white text-2xl`}
        aria-hidden="true"
      >
        {icon}
      </div>

      {/* Text & Number Section */}
      <div className="flex flex-col">
        <span className="text-sm text-gray-500">{text}</span>
        <span className="text-xl font-bold text-gray-900">{number}</span>
      </div>
    </div>
  );
};

SummaryCard.propTypes = {
  icon: PropTypes.node,
  text: PropTypes.string.isRequired,
  number: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  color: PropTypes.string,
};

export default SummaryCard;
