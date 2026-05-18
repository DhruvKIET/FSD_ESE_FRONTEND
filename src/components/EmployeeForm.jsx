import React, { useState } from 'react';
import api from '../utils/api';

const EmployeeForm = ({ onEmployeeAdded }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        department: '',
        skills: '',
        performanceScore: '',
        experience: '',
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const dataToSend = {
                ...formData,
                skills: formData.skills.split(',').map(s => s.trim()),
                performanceScore: Number(formData.performanceScore),
                experience: Number(formData.experience)
            };
            await api.post('/employees', dataToSend);
            setMessage('Employee added successfully!');
            setFormData({
                name: '',
                email: '',
                department: '',
                skills: '',
                performanceScore: '',
                experience: '',
            });
            if (onEmployeeAdded) onEmployeeAdded();
        } catch (err) {
            setMessage(err.response?.data?.error || 'Failed to add employee');
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Employee</h2>
            {message && (
                <p className={`mb-4 ${message.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
                    {message}
                </p>
            )}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                    name="name"
                    placeholder="Name"
                    className="p-2 border rounded"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    className="p-2 border rounded"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <input
                    name="department"
                    placeholder="Department"
                    className="p-2 border rounded"
                    value={formData.department}
                    onChange={handleChange}
                    required
                />
                <input
                    name="skills"
                    placeholder="Skills (comma separated)"
                    className="p-2 border rounded"
                    value={formData.skills}
                    onChange={handleChange}
                    required
                />
                <input
                    name="performanceScore"
                    type="number"
                    placeholder="Performance Score (0-100)"
                    className="p-2 border rounded"
                    value={formData.performanceScore}
                    onChange={handleChange}
                    required
                />
                <input
                    name="experience"
                    type="number"
                    placeholder="Years of Experience"
                    className="p-2 border rounded"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                />
                <button
                    type="submit"
                    className="md:col-span-2 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                >
                    Add Employee
                </button>
            </form>
        </div>
    );
};

export default EmployeeForm;
