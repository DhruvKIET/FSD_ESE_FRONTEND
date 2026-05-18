import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Search, Trash2, Filter } from 'lucide-react';

const EmployeeList = ({ refreshTrigger }) => {
    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchEmployees = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/employees${search ? `/search?department=${search}` : ''}`);
            setEmployees(response.data.data);
        } catch (err) {
            console.error('Failed to fetch employees');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, [refreshTrigger, search]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await api.delete(`/employees/${id}`);
                fetchEmployees();
            } catch (err) {
                alert('Failed to delete employee');
            }
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="p-4 sm:p-6 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-gray-800">Employee List</h2>
                <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Filter by department..."
                        className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {loading ? (
                <div className="p-8 text-center text-gray-600">Loading...</div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="bg-gray-50">
                                <th className="p-4 border-b font-semibold text-gray-700">Employee</th>
                                <th className="p-4 border-b font-semibold text-gray-700">Department</th>
                                <th className="p-4 border-b font-semibold text-gray-700">Score</th>
                                <th className="p-4 border-b font-semibold text-gray-700">Experience</th>
                                <th className="p-4 border-b font-semibold text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.length > 0 ? (
                                employees.map((emp) => (
                                    <tr key={emp._id} className="hover:bg-gray-50 transition">
                                        <td className="p-4 border-b">
                                            <div className="font-medium text-gray-900">{emp.name}</div>
                                            <div className="text-xs text-gray-500">{emp.email}</div>
                                        </td>
                                        <td className="p-4 border-b">
                                            <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                                                {emp.department}
                                            </span>
                                        </td>
                                        <td className="p-4 border-b text-gray-600 font-medium">{emp.performanceScore}</td>
                                        <td className="p-4 border-b text-gray-600">{emp.experience} yrs</td>
                                        <td className="p-4 border-b">
                                            <button
                                                onClick={() => handleDelete(emp._id)}
                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                                                title="Delete Employee"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center text-gray-500 italic">No employees found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default EmployeeList;
