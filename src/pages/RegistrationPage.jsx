import React from 'react';
import EmployeeForm from '../components/EmployeeForm';
import { useNavigate } from 'react-router-dom';

const RegistrationPage = () => {
    const navigate = useNavigate();

    const handleSuccess = () => {
        setTimeout(() => navigate('/employees'), 2000);
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Employee Registration</h2>
            <EmployeeForm onEmployeeAdded={handleSuccess} />
        </div>
    );
};

export default RegistrationPage;
