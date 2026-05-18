import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Layout = () => {
    return (
        <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
            <Navbar />
            {/* 
              On desktop, we have ml-64 to offset the fixed sidebar.
              On mobile, the sidebar is hidden/overlayed, so no margin, but we need mt-14 for the header.
            */}
            <div className="flex-1 lg:ml-64 transition-all duration-300">
                <main className="p-4 sm:p-6 lg:p-8 mt-14 lg:mt-0">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
