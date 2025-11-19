import React, { useEffect, useState } from "react";
import { fetchDepartments, getEmployees } from "../../utils/EmployeeHelper";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const Add = () => {
  const [departments, setDepartments] = useState(null);
  const [employees, setEmployees] = useState([]); // init to empty array to avoid map errors
  const [salary, setSalary] = useState({
    employeeId: null,
    basicSalary: 0,
    allowances: 0,
    deductions: 0,
    payDate: null,
  });
  const navigate = useNavigate(); // ✅ initialize hook
  const { id } = useParams();



  useEffect(() => {
    const getDepartments = async () => {
      const departments = await fetchDepartments();
      setDepartments(departments);
    };
    getDepartments();
  }, []);



  const handleDepartment = async (e) => {
    const emps = await getEmployees(e.target.value);
    setEmployees(emps);
  };



//   useEffect(() => {
//     const fetchEmployee = async () => {
//       try {
//         const response = await axios.get(
//           `http://localhost:5000/api/employee/${id}`,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//             },
//           }
//         );
//         if (response.data.success) {
//           const emp = response.data.employee;
//           setEmployee(emp); // keep full object for image + relationships
//           setFormData({
//             name: emp.userId?.name || "",
//             maritalStatus: emp.maritalStatus || "",
//             designation: emp.designation || "",
//             salary: emp.salary || "",
//             department: emp.department?._id || "",
//           });
//         }
//       } catch (error) {
//         if (error.response && !error.response.data.success) {
//           alert(error.response.data.error);
//         }
//       }
//     };
//     fetchEmployee();
//   }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSalary((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `http://localhost:5000/api/salary/add`,
        salary,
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
      {departments && salary ? (
         <div className="p-6">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-slate-800 tracking-tight">
              Add Salary
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Enter salary details for the selected employee
            </p>
            <div className="mt-3 w-20 h-1 bg-teal-500 mx-auto rounded-full shadow-sm"></div>
          </div>
        <div
          className="max-w-4xl mx-auto mt-10 p-6 md:p-10 rounded-3xl
                      bg-white/95 backdrop-blur-sm ring-1 ring-slate-100
                      shadow-[0_10px_30px_rgba(2,6,23,0.08)] border border-transparent"
        >
          

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* department  */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">




              <div >
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Department
                </label>
                <select
                  name="department"
                  onChange={handleDepartment}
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




              {/* employee  */}
              <div >
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Employee
                </label>
                <select
                  name="employeeId"
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                >
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp._id} value={emp._id}>
                      {emp.employeeId}
                    </option>
                  ))}
                </select>
              </div>




              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Basic Salary (₹)
                </label>
                <input
                  type="number"
                  name="basicSalary"
                  onChange={handleChange}
                  placeholder="basic salary"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>




              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Allowances (₹)
                </label>
                <input
                  type="number"
                  name="allowances"
                  onChange={handleChange}
                  placeholder="allowances"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>




              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Deductions (₹)
                </label>
                <input
                  type="number"
                  name="deductions"
                  onChange={handleChange}
                  placeholder="deductions"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>




              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Pay Date
                </label>
                <input
                  type="date"
                  name="payDate"
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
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
                Edit Salary
              </button>
            </div>
          </form>
        </div>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      )}
    </>
  );
};
export default Add;
