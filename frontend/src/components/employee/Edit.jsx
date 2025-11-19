import React, { useEffect, useState } from "react";
import { fetchDepartments } from "../../utils/EmployeeHelper";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const Edit = () => {
  const [employee, setEmployee] = useState(null); // will store full employee object
  const [formData, setFormData] = useState({
    name: "",
    maritalStatus: "",
    designation: "",
    salary: "",
    department: "",
  });
  const [departments, setDepartments] = useState(null);
  const navigate = useNavigate(); // ✅ initialize hook
  const { id } = useParams();

  useEffect(() => {
    const getDepartments = async () => {
      const departments = await fetchDepartments();
      setDepartments(departments);
    };
    getDepartments();
  }, []);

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
        const emp = response.data.employee;
        setEmployee(emp); // keep full object for image + relationships
        setFormData({
          name: emp.userId?.name || "",
          maritalStatus: emp.maritalStatus || "",
          designation: emp.designation || "",
          salary: emp.salary || "",
          department: emp.department?._id || "",
        });
      }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      }
    };
    fetchEmployee();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(
        `http://localhost:5000/api/employee/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`, // Fixed syntax
            // this quotes being removed here
          },
        }
      );
      if (response.data.success) {
        navigate("/admin-dashboard/employees");
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      }
    }
  };

  return (
  <>
    {departments && employee ? (
      <div className="max-w-4xl mx-auto mt-7 p-6 md:p-10 rounded-3xl
                      bg-white/95 backdrop-blur-sm ring-1 ring-slate-100
                      shadow-[0_10px_30px_rgba(2,6,23,0.08)] border border-transparent">
        <h2 className="text-3xl font-semibold text-center text-teal-700 mb-8">
          Update Employee
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image */}
          <div className="flex justify-center">
            <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-teal-500/20 overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.02]">
              <img
                src={
                  employee.userId?.profileImage
                    ? `http://localhost:5000/uploads/${employee.userId.profileImage}`
                    : "/fallback-avatar.png"
                }
                alt={employee.userId?.name || "Employee"}
                className="w-full h-full object-contained select-none"
                draggable="false"
              />
            </div>
          </div>

          {/* Fields grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Full name</label>
              <input
                type="text"
                name="name"
                placeholder="Insert Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Marital status</label>
              <select
                name="maritalStatus"
                onChange={handleChange}
                value={formData.maritalStatus}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
              >
                <option value="">Select Status</option>
                <option value="single">Single</option>
                <option value="married">Married</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Designation</label>
              <input
                type="text"
                name="designation"
                onChange={handleChange}
                placeholder="Designation"
                value={formData.designation}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Salary (₹)</label>
              <input
                type="number"
                name="salary"
                onChange={handleChange}
                value={formData.salary}
                placeholder="Salary"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-600 mb-1">Department</label>
              <select
                name="department"
                onChange={handleChange}
                value={formData.department}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
              >
                <option value="">Select Department</option>
                {departments.map((dep) => (
                  <option key={dep._id} value={dep._id}>
                    {dep.dep_name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/admin-dashboard/employees")}
              className="px-4 py-2 rounded-md bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 rounded-md bg-teal-600 text-white font-semibold hover:bg-teal-700 shadow"
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    ) : (
      <div className="text-center py-12 text-gray-500">Loading...</div>
    )}
  </>
);

};
export default Edit;
