import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Users, TrendingUp, Award, Clock } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({
        total: 0,
        avgScore: 0,
        topDepartment: 'N/A',
        experience: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/employees');
                const data = res.data.data;
                if (data.length > 0) {
                    const avg = data.reduce((acc, curr) => acc + curr.performanceScore, 0) / data.length;
                    const exp = data.reduce((acc, curr) => acc + curr.experience, 0) / data.length;
                    
                    // Simple top dept logic
                    const depts = data.map(e => e.department);
                    const topDept = depts.sort((a,b) =>
                        depts.filter(v => v===a).length - depts.filter(v => v===b).length
                    ).pop();

                    setStats({
                        total: data.length,
                        avgScore: avg.toFixed(1),
                        topDepartment: topDept,
                        experience: exp.toFixed(1)
                    });
                }
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">System Overview</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard icon={<Users className="text-blue-600" />} label="Total Employees" value={stats.total} />
                <StatCard icon={<TrendingUp className="text-green-600" />} label="Avg Performance" value={`${stats.avgScore}%`} />
                <StatCard icon={<Award className="text-purple-600" />} label="Top Department" value={stats.topDepartment} />
                <StatCard icon={<Clock className="text-orange-600" />} label="Avg Experience" value={`${stats.experience} yrs`} />
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">Welcome to Employee AI Analytics</h3>
                <p className="text-gray-600 leading-relaxed">
                    Use the sidebar to navigate through the system. You can register new employees, 
                    manage existing records, and use our advanced AI engine to generate recommendations 
                    for promotions and training based on real-time performance data.
                </p>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center space-x-4">
        <div className="p-3 bg-gray-50 rounded-lg">{icon}</div>
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

export default Dashboard;
