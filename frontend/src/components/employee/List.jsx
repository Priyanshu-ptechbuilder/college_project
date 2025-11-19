import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { EmployeeButtons, columns } from "../../utils/EmployeeHelper";
import DataTable from "react-data-table-component";
import { FiSearch, FiX } from "react-icons/fi";

const customStyles = {
  rows: {
    style: {
      minHeight: "56px",
      transition: "background-color 120ms ease",
    },
    highlightOnHoverStyle: {
      backgroundColor: "#f1f5f9", // tailwind slate-100
      borderBottomColor: "#d1d5db",
      borderRadius: "4px",
      outline: "none",
    },
  },
  headCells: {
    style: {
      paddingLeft: "16px",
      paddingRight: "16px",
      fontWeight: 700,
      fontSize: "14px",
      textTransform: "none",
      whiteSpace: "nowrap",
      color: "#0f172a", // slate-900
    },
  },
  cells: {
    style: {
      paddingLeft: "16px",
      paddingRight: "16px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      whiteSpace: "normal",
      wordBreak: "break-word",
      fontWeight: 500,
      fontSize: "14px",
      color: "#0f172a",
    },
  },
};

const conditionalRowStyles = [
  {
    when: (row) => true,
    style: (row, index) => ({
      backgroundColor: index % 2 === 0 ? "white" : "#fbfdff", // subtle zebra
    }),
  },
];

const List = () => {
  const [employees, setEmployees] = useState([]);
  const [empLoading, setEmpLoading] = useState(false);
  const [query, setQuery] = useState("");

  // derived filtered list
  const filtered = useMemo(() => {
    if (!query?.trim()) return employees;
    const q = query.toLowerCase();
    return employees.filter(
      (e) =>
        String(e.name || "").toLowerCase().includes(q) ||
        String(e.dep_name || "").toLowerCase().includes(q)
    );
  }, [employees, query]);

  useEffect(() => {
    const fetchEmployees = async () => {
      setEmpLoading(true);
      try {
        const response = await axios.get("http://localhost:5000/api/employee", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (response.data.success) {
          let sno = 1;
          const data = response.data.employees.map((emp) => ({
            _id: emp._id,
            sno: sno++,
            dep_name: emp.department?.dep_name || "-",
            name: emp.userId?.name || "-",
            dob: emp.dob ? new Date(emp.dob).toLocaleDateString() : "-",
            profileImage: (
              <img
                width={40}
                height={40}
                className="rounded-full object-cover border-2 border-white shadow-sm"
                alt={emp.userId?.name || "profile"}
                src={
                  emp.userId?.profileImageUrl ||
                  `http://localhost:5000/uploads/${emp.userId?.profileImage}`
                }
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/fallback-avatar.png";
                }}
              />
            ),
            action: <EmployeeButtons Id={emp._id} />,
          }));
          setEmployees(data);
        } else {
          alert(response.data.error || "failed to load employees");
        }
      } catch (error) {
        console.error(error);
        if (error?.response?.data && !error.response.data.success) {
          alert(error.response.data.error || "Something went wrong");
        } else {
          alert("Unable to fetch employees. Check server connection.");
        }
      } finally {
        setEmpLoading(false);
      }
    };
    fetchEmployees();
  }, []);


  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-slate-800">Manage Employees</h3>
        <p className="text-sm text-slate-500">All employees & their departments</p>
                    <div className="mt-3 w-20 h-1 bg-teal-500 mx-auto rounded-full shadow-sm"></div>

      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
        <div className="w-full sm:w-1/2 relative">
          <FiSearch className="absolute left-3 top-3 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Search by name or department"
            className="w-full pl-10 pr-10 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-700 shadow-sm"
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

        <div className="ml-auto">
          <Link
            to="/admin-dashboard/add-employee"
            className="inline-flex items-center gap-2 px-5 py-2 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition duration-200 shadow-sm"
          >
            Add New Employee
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-md shadow-sm overflow-hidden border border-slate-100">
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
          <div className="text-sm text-slate-600">Showing {filtered.length} employees</div>
          <div className="text-xs text-slate-400">Updated just now</div>
        </div>

        <div className="p-4">
          <DataTable
            columns={columns}
            data={filtered}
            progressPending={empLoading}
            pagination
            responsive
            customStyles={customStyles}
            conditionalRowStyles={conditionalRowStyles}
            highlightOnHover
            noHeader
            paginationPerPage={10}
            paginationRowsPerPageOptions={[10, 20, 50]}
            // optionally add defaultSortFieldId if your columns have id
          />
        </div>

        {/* empty state */}
        {!empLoading && filtered.length === 0 && (
          <div className="px-6 py-8 text-center text-slate-500">
            No employees found. Try a different search or add a new employee.
          </div>
        )}
      </div>
    </div>
  );
};

export default List;
