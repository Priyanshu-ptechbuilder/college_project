import React, { useState, useMemo } from "react";

/**
 * AttendanceReports.jsx
 * - Fixed date parsing/filtering so selecting dates (e.g. 2025-11-19 -> 2025-11-22)
 *   will reliably show only those records on those days.
 * - Keeps dummy data for 2025-11-19..22 included in the dataset.
 *
 * Requires Tailwind CSS for styling (same as your original).
 */

// -- helpers --
function parseDateYMD(yyyyMmDd) {
  // parse 'YYYY-MM-DD' into a local Date at midnight (avoid 'new Date("YYYY-MM-DD")' ambiguity)
  if (!yyyyMmDd) return null;
  const [y, m, d] = yyyyMmDd.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function choice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function randomCheckIn() {
  const hour = randInt(8, 19);
  const minute = randInt(0, 59);
  const meridian = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  const mm = String(minute).padStart(2, "0");
  return `${displayHour}:${mm} ${meridian}`;
}

// -- sample data (original + generated for 19..22) --
const originalSamples = [
  {
    date: "2025-11-15",
    staffName: "priyanshu patel",
    employeeId: "priyanshu27",
    department: "IT",
    status: "Present",
    checkIn: "3:14 PM",
    aiConfidence: 85,
  },
  {
    date: "2025-11-14",
    staffName: "priyanshu patel",
    employeeId: "priyanshu27",
    department: "IT",
    status: "Present",
    checkIn: "6:39 PM",
    aiConfidence: 85,
  },
  {
    date: "2025-11-14",
    staffName: "aditya yadav",
    employeeId: "aditya",
    department: "Teaching",
    status: "Present",
    checkIn: "7:07 PM",
    aiConfidence: 85,
  },
  {
    date: "2025-11-14",
    staffName: "atul",
    employeeId: "atul01",
    department: "Teaching",
    status: "Present",
    checkIn: "7:17 PM",
    aiConfidence: 85,
  },
];

const NAMES = [
  "priyanshu patel",
  "aditya yadav",
  "atul",
  "ravi kumar",
  "neha singh",
  "ankit joshi",
  "sneha verma",
  "rahul sharma",
];
const EMP_IDS = ["p27", "aditya01", "atul01", "ravi09", "neha77", "ankit12", "sneha04", "rahul33"];
const DEPARTMENTS = ["IT", "Teaching", "HR", "Finance", "Support"];

function generateRandomForDate(dateStr, count = 6) {
  const rows = [];
  for (let i = 0; i < count; i++) {
    const name = choice(NAMES);
    const idx = NAMES.indexOf(name);
    const employeeId = EMP_IDS[idx] || `emp${randInt(10, 99)}`;
    const dept = choice(DEPARTMENTS);
    const status = Math.random() < 0.85 ? "Present" : choice(["Absent", "On Leave"]);
    const aiConfidence = Math.max(60, randInt(70, 98));
    rows.push({
      date: dateStr,
      staffName: name,
      employeeId,
      department: dept,
      status,
      checkIn: status === "Present" ? randomCheckIn() : "",
      aiConfidence,
    });
  }
  return rows;
}

const extraDays = ["2025-11-19", "2025-11-20", "2025-11-21", "2025-11-22"];
let generatedSamples = [];
for (const d of extraDays) {
  generatedSamples = generatedSamples.concat(generateRandomForDate(d, randInt(4, 8)));
}

const sampleRecords = [...originalSamples, ...generatedSamples];

// -- component --
export default function AttendanceReports() {
  // default date range (you can change)
  const [startDate, setStartDate] = useState("2025-11-01");
  const [endDate, setEndDate] = useState("2025-11-30");
  const [department, setDepartment] = useState("All Departments");
  const [status, setStatus] = useState("All Status");

  const [records] = useState(sampleRecords);

  const departments = useMemo(() => {
    const found = Array.from(new Set(records.map((r) => r.department))).sort();
    return ["All Departments", ...found];
  }, [records]);

  const statuses = useMemo(() => ["All Status", "Present", "Absent", "On Leave"], []);

  // ---------- FIXED filtering logic ----------
  const filtered = useMemo(() => {
    // if either date is missing, return empty or all depending on your preference.
    // Here: if both missing -> return all; if one missing -> treat missing as open bound.
    const hasStart = Boolean(startDate);
    const hasEnd = Boolean(endDate);

    const s = hasStart ? parseDateYMD(startDate) : null;
    const e = hasEnd ? parseDateYMD(endDate) : null;
    if (e) e.setHours(23, 59, 59, 999); // include entire end day

    const sMs = s ? s.getTime() : -Infinity;
    const eMs = e ? e.getTime() : Infinity;

    return records.filter((r) => {
      // r.date may be 'YYYY-MM-DD' or an ISO string; normalize by taking first 10 chars and parsing
      const recDateStr = String(r.date).slice(0, 10);
      const recDate = parseDateYMD(recDateStr);
      if (!recDate) return false;
      const recMs = recDate.getTime();

      if (recMs < sMs || recMs > eMs) return false;
      if (department !== "All Departments" && r.department !== department) return false;
      if (status !== "All Status" && r.status !== status) return false;
      return true;
    });
  }, [records, startDate, endDate, department, status]);

  const total = filtered.length;
  const presentCount = filtered.filter((r) => r.status === "Present").length;
  const absentCount = filtered.filter((r) => r.status === "Absent").length;
  const avgConfidence =
    filtered.length === 0 ? 0 : Math.round(filtered.reduce((s, r) => s + (r.aiConfidence || 0), 0) / filtered.length);

  function exportToCSV() {
    const header = ["Date", "Staff Name", "Employee ID", "Department", "Status", "Check In", "AI Confidence (%)"];
    const rows = filtered.map((r) => [r.date, r.staffName, r.employeeId, r.department, r.status, r.checkIn, r.aiConfidence]);
    const csv = [header, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-report-${startDate}-to-${endDate}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <main className="flex-1 p-8">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Attendance Reports</h1>
          <button onClick={exportToCSV} className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-md shadow-sm">
            Export to CSV
          </button>
        </header>

        {/* Filters card */}
        <section className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs text-slate-500">Start Date</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="mt-1 block w-full border rounded-md px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs text-slate-500">End Date</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="mt-1 block w-full border rounded-md px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs text-slate-500">Department</label>
              <select value={department} onChange={(e) => setDepartment(e.target.value)} className="mt-1 block w-full border rounded-md px-3 py-2">
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-500">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="mt-1 block w-full border rounded-md px-3 py-2">
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* KPI cards */}
        <section className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <div className="text-sm text-slate-500">Total Records</div>
            <div className="mt-2 text-2xl font-semibold">{total}</div>
            <div className="text-xs text-slate-400">{filtered.length} entries</div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <div className="text-sm text-slate-500">Present</div>
            <div className="mt-2 text-2xl font-semibold">{presentCount}</div>
            <div className="text-xs text-slate-400">{total === 0 ? "0%" : `${Math.round((presentCount / total) * 100)}% of total`}</div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <div className="text-sm text-slate-500">Absent</div>
            <div className="mt-2 text-2xl font-semibold">{absentCount}</div>
            <div className="text-xs text-slate-400">{total === 0 ? "0%" : `${Math.round((absentCount / total) * 100)}% of total`}</div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <div className="text-sm text-slate-500">Avg AI Confidence</div>
            <div className="mt-2 text-2xl font-semibold">{avgConfidence}%</div>
            <div className="text-xs text-slate-400">Verification accuracy</div>
          </div>
        </section>

        {/* Table */}
        <section className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-md font-medium mb-4">Attendance Records ({filtered.length})</h3>
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="text-left text-sm text-slate-500 border-b">
                  <th className="py-2">Date</th>
                  <th className="py-2">Staff Name</th>
                  <th className="py-2">Employee ID</th>
                  <th className="py-2">Department</th>
                  <th className="py-2">Status</th>
                  <th className="py-2">Check In</th>
                  <th className="py-2">AI Confidence</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, idx) => (
                  <tr key={idx} className="text-sm text-slate-700">
                    <td className="py-3">{formatDate(r.date)}</td>
                    <td className="py-3 capitalize">{r.staffName}</td>
                    <td className="py-3">{r.employeeId}</td>
                    <td className="py-3">
                      <span className="text-xs px-2 py-1 rounded-md bg-indigo-50">{r.department}</span>
                    </td>
                    <td className="py-3">
                      <span
                        className={`text-xs px-2 py-1 rounded-md ${
                          r.status === "Present" ? "bg-emerald-100 text-emerald-700" : r.status === "Absent" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3">{r.checkIn || "-"}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-40 bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div style={{ width: `${r.aiConfidence}%` }} className="h-2 rounded-full bg-emerald-400" />
                        </div>
                        <div className="text-xs">{r.aiConfidence}%</div>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400">
                      No records found for selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

function formatDate(d) {
  const dt = new Date(String(d).slice(0, 10) + "T00:00:00");
  return dt.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}
