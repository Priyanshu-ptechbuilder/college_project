// DepartmentList.jsx
import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";
import { columns, DepartmentButtons, customStyles } from "../../utils/DepartmentHelper";
import axios from "axios";
import { FiSearch, FiX } from "react-icons/fi";

const conditionalRowStyles = [
  {
    when: (row) => true,
    style: (row, index) => ({
      backgroundColor: index % 2 === 0 ? "white" : "#fbfdff",
    }),
  },
];

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [depLoading, setDepLoading] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchDepartments = async () => {
      setDepLoading(true);
      try {
        const response = await axios.get("http://localhost:5000/api/department", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (response.data.success) {
          let sno = 1;
          const data = response.data.departments.map((dep) => ({
            _id: dep._id,
            sno: sno++,
            dep_name: dep.dep_name,
            action: <DepartmentButtons DeptId={dep._id} />,
          }));
          setDepartments(data);
        } else {
          alert(response.data.error || "Failed to load departments");
        }
      } catch (error) {
        console.error(error);
        if (error?.response?.data && !error.response.data.success) {
          alert(error.response.data.error || "Failed to load departments");
        } else {
          alert("Unable to fetch departments. Check server connection.");
        }
      } finally {
        setDepLoading(false);
      }
    };

    fetchDepartments();
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return departments;
    const q = query.toLowerCase();
    return departments.filter((d) => String(d.dep_name || "").toLowerCase().includes(q));
  }, [departments, query]);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-slate-800">Manage Departments</h3>
          <p className="text-sm text-slate-500 mt-1">Create, edit or remove departments</p>
                      <div className="mt-3 w-20 h-1 bg-teal-500 mx-auto rounded-full shadow-sm"></div>

        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
          <div className="w-full sm:w-1/2 relative">
            <FiSearch className="absolute left-3 top-3 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Search by department name"
              className="w-full pl-10 pr-10 py-2 rounded-xl border border-slate-200 bg-slate-50
                         focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-700 shadow-sm"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-2 top-2 p-1 rounded-md hover:bg-slate-100"
                aria-label="Clear search"
              >
                <FiX className="text-slate-500" />
              </button>
            )}
          </div>

          <div className="ml-auto w-full sm:w-auto">
            <Link
              to="/admin-dashboard/add-department"
              className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg
                         bg-teal-600 text-white font-medium hover:bg-teal-700 transition shadow-sm"
            >
              Add New Department
            </Link>
          </div>
        </div>

        {/* Table card */}
        <div className="bg-white rounded-md shadow-sm overflow-hidden border border-slate-100">
          {/* status bar */}
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <div className="text-sm text-slate-600">Showing {filtered.length} departments</div>
            <div className="text-xs text-slate-400">{depLoading ? "Updating..." : "All data loaded"}</div>
          </div>

          {/* Table */}
          <div className="p-4">
            {depLoading ? (
              <div className="flex items-center justify-center py-12">
                <svg className="animate-spin h-8 w-8 text-teal-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
              </div>
            ) : (
              <DataTable
                columns={columns}
                data={filtered}
                customStyles={customStyles}
                pagination
                highlightOnHover
                responsive
                conditionalRowStyles={conditionalRowStyles}
                noHeader
                paginationPerPage={10}
                paginationRowsPerPageOptions={[10, 20, 50]}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentList;
