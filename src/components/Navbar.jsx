import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Users, UserPlus, Sparkles, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { logout, user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);

    const navLinks = [
        { to: "/", icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard" },
        { to: "/add-employee", icon: <UserPlus className="w-5 h-5" />, label: "Registration" },
        { to: "/employees", icon: <Users className="w-5 h-5" />, label: "Employee List" },
        { to: "/ai-recommendations", icon: <Sparkles className="w-5 h-5" />, label: "AI Insights" },
    ];

    return (
        <>
            {/* Mobile Header */}
            <div className="lg:hidden bg-white border-b px-4 py-3 flex justify-between items-center fixed top-0 w-full z-50">
                <h1 className="text-xl font-bold text-blue-600">ESE Paper AI</h1>
                <button onClick={toggleSidebar} className="p-2 text-gray-600">
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Backdrop for mobile */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black opacity-50 z-40 lg:hidden"
                    onClick={toggleSidebar}
                ></div>
            )}

            {/* Sidebar */}
            <nav className={`
                bg-white shadow-md h-screen w-64 fixed left-0 top-0 flex flex-col border-r z-50 transition-transform duration-300
                ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                <div className="p-6 border-b hidden lg:block">
                    <h1 className="text-xl font-bold text-blue-600">ESE Paper AI</h1>
                    <p className="text-xs text-gray-500 mt-1">Employee Analytics System</p>
                </div>

                {/* Mobile specific spacer */}
                <div className="h-16 lg:hidden"></div>

                <div className="flex-1 py-6 space-y-2 px-4 overflow-y-auto">
                    {navLinks.map((link) => (
                        <NavLink 
                            key={link.to}
                            to={link.to} 
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) => `flex items-center space-x-3 p-3 rounded-lg transition ${isActive ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-600 hover:bg-gray-100'}`}
                        >
                            {link.icon}
                            <span>{link.label}</span>
                        </NavLink>
                    ))}
                </div>

                <div className="p-4 border-t bg-gray-50">
                    <div className="flex items-center space-x-3 mb-4 px-2">
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs shrink-0">
                            {user?.name?.charAt(0)}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-gray-800 truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button 
                        onClick={logout}
                        className="w-full flex items-center justify-center space-x-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm font-medium">Logout</span>
                    </button>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
