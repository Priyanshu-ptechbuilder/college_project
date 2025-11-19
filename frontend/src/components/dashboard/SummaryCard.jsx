/*import React from'react'
const SummaryCard =({icon, text, number, color}) =>{
    return (
        <div className="rounded flex bg-white">
            <div className ={`text-3xl flex justify-center items-center  ${color} text-white px-5`}>
                {icon}
            </div>
            <div className ="p1-5 py-1 p-4">
                <p className ="text-1g ">{text}</p>
                <p className ="text-x1 font-bold">{number}</p>
            </div>
        </div>
    )
}
export default SummaryCard
*/


// SummaryCard.jsx
import React from "react";
import PropTypes from "prop-types";

const SummaryCard = ({ icon, text, number, color = "bg-gray-800" }) => {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white shadow-sm p-4">
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-lg ${color} text-white text-2xl`}
        aria-hidden="true"
      >
        {icon}
      </div>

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
