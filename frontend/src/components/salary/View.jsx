import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const View = () => {
    const [salaries, setSalaries] = useState(null);
    const [filteredSalaries, setFilteredSalaries] = useState(null);
    const { id } = useParams();
    let sno = 1;

    const fetchSalaries = async () => {
        try {
            const response = await axios.get(`http://localhost:5000/api/salary/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            });

            console.log(response.data);

            if (response.data.success) {
                setSalaries(response.data.salary);
                setFilteredSalaries(response.data.salary);
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                alert(error.message);
            }
        }
    };

    useEffect(() => {
        fetchSalaries();
    }, []);

    const filterSalaries = (q) => {
        const filteredRecords = salaries.filter((leave) =>
            leave.employeeId.toLocaleLowerCase().includes(q.toLocaleLowerCase())
        );
        setFilteredSalaries(filteredRecords);
    };

    return (
        <>
            {filteredSalaries === null ? (
                <div className="text-center text-gray-600 mt-10">Loading...</div>
            ) : (
                <div className="overflow-x-auto p-5">
                    <div className="text-center mb-5">
                        <h2 className="text-2xl font-bold text-gray-800">Salary History</h2>
                    </div>

                    <div className="mb-4 flex justify-end">
                        <input
                            type="text"
                            placeholder="Search by Employee ID"
                            onChange={filterSalaries} className="border border-gray-300 rounded-md px-3 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>
                    {filteredSalaries.length > 0 ? (
                        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
                            <thead className="bg-blue-500 text-white">
                                <tr>
                                    <th className="py-3 px-5 text-left">SNO</th>
                                    <th className="py-3 px-5 text-left">Employee ID</th>
                                    <th className="py-3 px-5 text-left">Salary</th>
                                    <th className="py-3 px-5 text-left">Allowances</th>
                                    <th className="py-3 px-5 text-left">Deduction</th>
                                    <th className="py-3 px-5 text-left">Total</th>
                                    <th className="py-3 px-5 text-left">Pay Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredSalaries.map((salary, index) => (
                                    <tr
                                        key={salary._id}
                                        className={`border-b hover:bg-blue-50 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"
                                            }`}
                                    >
                                        <td className="py-3 px-5">{sno++}</td>
                                        <td className="py-3 px-5">{salary.employeeId.employeeId}</td>
                                        <td className="py-3 px-5">{salary.basicSalary}</td>
                                        <td className="py-3 px-5">₹{salary.allowances}</td>
                                        <td className="py-3 px-5">₹{salary.deductions}</td>
                                        <td className="py-3 px-5">₹{salary.netSalary}</td>
                                        <td className="py-3 px-5">
                                            {new Date(salary.payDate).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ): <div>No Records </div>}


                </div>
            )}
        </>
    );
};

export default View;
