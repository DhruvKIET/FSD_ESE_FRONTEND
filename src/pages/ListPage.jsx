import React from 'react';
import EmployeeList from '../components/EmployeeList';

const ListPage = () => {
    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Employee Management</h2>
            <EmployeeList />
        </div>
    );
};

export default ListPage;
