// LeaveList.jsx
import React, { useState, useEffect, useMemo } from "react";
import { Dialog } from "@headlessui/react";
import axios from "axios";
import { useAuth } from "../../../../backend/context/authContext";
import { FiSearch, FiX } from "react-icons/fi";

const LeaveList = () => {
  const { user } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [staffName, setStaffName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [leaveData, setLeaveData] = useState([]);
  const [filteredLeaveData, setFilteredLeaveData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [query, setQuery] = useState("");

  // Fetch leaves
  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/leave/get", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLeaveData(res.data.leaves);
      setFilteredLeaveData(res.data.leaves);
    } catch (error) {
      console.error(error);
      alert("Failed to load leave data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  useEffect(() => {
    let data = leaveData;

    if (statusFilter !== "All") {
      data = data.filter((leave) => leave.status === statusFilter);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      data = data.filter((leave) =>
        String(leave.staffName || "").toLowerCase().includes(q)
      );
    }

    setFilteredLeaveData(data);
  }, [statusFilter, leaveData, query]);

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/leave/update-status/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchLeaves();
    } catch (error) {
      console.error(error);
      alert("Failed to update leave status");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (new Date(startDate) > new Date(endDate)) {
      alert("End date cannot be before start date");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/leave/add",
        { staffName, startDate, endDate, reason },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Leave Request Submitted Successfully!");
      setIsOpen(false);
      resetForm();
      fetchLeaves();
    } catch (error) {
      console.error(error);
      alert("Error submitting leave request");
    }
  };

  const resetForm = () => {
    setStaffName("");
    setStartDate("");
    setEndDate("");
    setReason("");
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      Approved: "bg-green-50 text-green-700 border-green-200",
      Rejected: "bg-red-50 text-red-700 border-red-200",
      Pending: "bg-amber-50 text-amber-700 border-amber-200",
    };
    return `px-3 py-1.5 rounded-full text-sm font-medium border ${
      statusConfig[status] || statusConfig.Pending
    }`;
  };

  const filterOptions = [
    { value: "All", label: "All", count: leaveData.length },
    {
      value: "Pending",
      label: "Pending",
      count: leaveData.filter((l) => l.status === "Pending").length,
    },
    {
      value: "Approved",
      label: "Approved",
      count: leaveData.filter((l) => l.status === "Approved").length,
    },
    {
      value: "Rejected",
      label: "Rejected",
      count: leaveData.filter((l) => l.status === "Rejected").length,
    },
  ];

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto text-center mb-8">
        <h3 className="text-2xl font-bold text-slate-800">Leave Management</h3>
        <p className="text-sm text-slate-500 mt-1">
          {user.role === "admin"
            ? "Manage all employee leave requests"
            : "View your leave history"}
        </p>
        <div className="mt-3 w-20 h-1 bg-teal-500 mx-auto rounded-full shadow-sm"></div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
        <div className="w-full sm:w-1/2 relative">
          <FiSearch className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by staff name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-10 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-sm"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-2 top-2 p-1 rounded-md hover:bg-slate-100"
            >
              <FiX className="text-slate-500" />
            </button>
          )}
        </div>

        {user.role === "employee" && (
          <button
            onClick={() => setIsOpen(true)}
            className="ml-auto inline-flex items-center gap-2 px-5 py-2 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition shadow-sm"
          >
            New Leave Request
          </button>
        )}
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-md shadow-sm overflow-hidden border border-slate-100">
        {/* Status bar */}
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
          <div className="text-sm text-slate-600">
            Showing {filteredLeaveData.length} of {leaveData.length} leaves
          </div>
          <div className="text-xs text-slate-400">
            {loading ? "Updating..." : "All data loaded"}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex justify-center py-12">
              <svg
                className="animate-spin h-8 w-8 text-teal-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
            </div>
          ) : (
            <table className="w-full text-sm text-left text-gray-700">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3">Staff Name</th>
                  <th className="px-6 py-3">Date Range</th>
                  <th className="px-6 py-3">Reason</th>
                  <th className="px-6 py-3">Applied On</th>
                  <th className="px-6 py-3">Status</th>
                  {user.role === "admin" && <th className="px-6 py-3">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredLeaveData.map((leave, idx) => (
                  <tr
                    key={leave._id}
                    className={`hover:bg-gray-50 ${
                      idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-6 py-4">{leave.staffName}</td>
                    <td className="px-6 py-4">
                      {leave.startDate} to {leave.endDate}
                    </td>
                    <td className="px-6 py-4">{leave.reason}</td>
                    <td className="px-6 py-4">
                      {new Date(leave.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <span className={getStatusBadge(leave.status)}>
                        {leave.status}
                      </span>
                    </td>
                    {user.role === "admin" && (
                      <td className="px-6 py-4 space-x-2">
                        {leave.status !== "Approved" && (
                          <button
                            onClick={() => updateStatus(leave._id, "Approved")}
                            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-xs"
                          >
                            Approve
                          </button>
                        )}
                        {leave.status !== "Rejected" && (
                          <button
                            onClick={() => updateStatus(leave._id, "Rejected")}
                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
                          >
                            Reject
                          </button>
                        )}
                        {(leave.status === "Approved" || leave.status === "Rejected") && (
                          <button
                            onClick={() => updateStatus(leave._id, "Pending")}
                            className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 text-xs"
                          >
                            Reset
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Employee Modal */}
      {user.role === "employee" && (
        <Dialog open={isOpen} onClose={() => setIsOpen(false)}>
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
              <div className="bg-gradient-to-r from-[#00786f] to-[#005e57] px-6 py-5 rounded-t-2xl flex justify-between items-center">
                <Dialog.Title className="text-xl font-bold text-white">
                  New Leave Request
                </Dialog.Title>
                <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                  <FiX className="w-6 h-6" />
                </button>
              </div>

              <form className="p-6 space-y-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Staff Name"
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-teal-400"
                  required
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-teal-400"
                    required
                  />
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-teal-400"
                    required
                  />
                </div>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Reason for leave"
                  rows="4"
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-teal-400 resize-none"
                  required
                />
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 border rounded-xl text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </Dialog.Panel>
          </div>
        </Dialog>
      )}
    </div>
  );
};

export default LeaveList;
