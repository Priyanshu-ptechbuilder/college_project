import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const View = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/employee/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.data.success) {
          setEmployee(response.data.employee);
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      }
    };
    fetchEmployee();
  }, []);

  return (
    <>
      {employee ? (
        <div
          className="max-w-4xl mx-auto mt-10 p-8 md:p-10 rounded-2xl
                      bg-white/95 backdrop-blur-sm
                      ring-1 ring-slate-100 shadow-xl
                      border border-transparent"
        >
          <h2 className="text-3xl font-semibold text-center text-teal-700 mb-10">
            Employee Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div
              className="w-full max-w-md overflow-hidden rounded-xl shadow-lg
                         border border-slate-100 hover:shadow-2xl transition transform
                         duration-300 hover:-translate-y-1"
            >
              <img
                src={`http://localhost:5000/uploads/${employee.userId.profileImage}`}
                className="w-full h-72 md:h-[28rem] object-cover
                           select-none cursor-pointer
                           transition-transform duration-500 ease-in-out
                           hover:scale-105"
                draggable="false"
              />
            </div>

            <div className="max-w-xl mx-auto">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-white border border-gray-100 shadow-sm">
                  <dt className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Name
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-gray-800">
                    {employee.userId?.name}
                  </dd>
                </div>

                <div className="p-4 rounded-lg bg-white border border-gray-100 shadow-sm">
                  <dt className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Employee ID
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-gray-800">
                    {employee.employeeId}
                  </dd>
                </div>

                <div className="p-4 rounded-lg bg-white border border-gray-100 shadow-sm">
                  <dt className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Date of Birth
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-gray-800">
                    {employee.dob
                      ? new Date(employee.dob).toLocaleDateString()
                      : "-"}
                  </dd>
                </div>

                <div className="p-4 rounded-lg bg-white border border-gray-100 shadow-sm">
                  <dt className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Gender
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-gray-800">
                    {employee.gender || "-"}
                  </dd>
                </div>

                <div className="p-4 rounded-lg bg-white border border-gray-100 shadow-sm">
                  <dt className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Department
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-gray-800">
                    {employee.department?.dep_name || "-"}
                  </dd>
                </div>

                <div className="p-4 rounded-lg bg-white border border-gray-100 shadow-sm">
                  <dt className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Marital Status
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-gray-800">
                    {employee.maritalStatus || "-"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      ) : (
        <div>Loading....</div>
      )}
    </>
  );
};

export default View;
