import React, { useState } from 'react';
import api from '../utils/api';
import { Sparkles, Loader2, Award, BookOpen, BarChart3, MessageSquareText, AlertCircle } from 'lucide-react';

const AIRecommendations = () => {
    const [recommendations, setRecommendations] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const generateRecommendations = async () => {
        try {
            setLoading(true);
            setError('');
            const response = await api.post('/ai/recommend', {});
            setRecommendations(response.data.data);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to generate recommendations. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 sm:p-10 text-white shadow-lg">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                            <Sparkles className="w-6 h-6 text-yellow-400" />
                            <h2 className="text-2xl sm:text-3xl font-bold">AI Talent Insights</h2>
                        </div>
                        <p className="text-blue-100 max-w-md">
                            Analyze your workforce data with our advanced AI engine to unlock growth opportunities and performance rankings.
                        </p>
                    </div>
                    <button
                        onClick={generateRecommendations}
                        disabled={loading}
                        className={`
                            flex items-center justify-center space-x-2 px-8 py-4 rounded-xl font-bold transition-all transform active:scale-95
                            ${loading 
                                ? 'bg-white/20 text-white cursor-not-allowed' 
                                : 'bg-white text-blue-700 hover:bg-blue-50 shadow-xl hover:shadow-2xl'
                            }
                        `}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                <span>Analyzing Data...</span>
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-5 h-5" />
                                <span>Generate AI Report</span>
                            </>
                        )}
                    </button>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg flex items-center space-x-3">
                    <AlertCircle className="text-red-500 w-5 h-5" />
                    <p className="text-red-700 font-medium">{error}</p>
                </div>
            )}

            {recommendations ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
                    <InsightCard 
                        icon={<Award className="w-6 h-6" />}
                        title="Promotion & Career Path"
                        data={recommendations.promotionRecommendations}
                        color="blue"
                    />
                    <InsightCard 
                        icon={<BarChart3 className="w-6 h-6" />}
                        title="Employee Rankings"
                        data={recommendations.employeeRanking}
                        color="emerald"
                    />
                    <InsightCard 
                        icon={<BookOpen className="w-6 h-6" />}
                        title="Skill Enhancement"
                        data={recommendations.trainingSuggestions}
                        color="amber"
                    />
                    <InsightCard 
                        icon={<MessageSquareText className="w-6 h-6" />}
                        title="Performance Feedback"
                        data={recommendations.generalFeedback}
                        color="purple"
                    />
                </div>
            ) : (
                !loading && (
                    <div className="flex flex-col items-center justify-center py-20 bg-white border-2 border-dashed rounded-2xl text-gray-400">
                        <div className="bg-gray-50 p-4 rounded-full mb-4">
                            <Sparkles className="w-10 h-10 text-gray-300" />
                        </div>
                        <p className="text-lg font-medium">Ready to see your AI insights?</p>
                        <p className="text-sm">Click the button above to start the analysis.</p>
                    </div>
                )
            )}
        </div>
    );
};

const InsightCard = ({ icon, title, data, color }) => {
    const colors = {
        blue: "bg-blue-50 border-blue-100 text-blue-800 icon:text-blue-600",
        emerald: "bg-emerald-50 border-emerald-100 text-emerald-800 icon:text-emerald-600",
        amber: "bg-amber-50 border-amber-100 text-amber-800 icon:text-amber-600",
        purple: "bg-purple-50 border-purple-100 text-purple-800 icon:text-purple-600",
    };

    const iconColors = {
        blue: "text-blue-600 bg-blue-100",
        emerald: "text-emerald-600 bg-emerald-100",
        amber: "text-amber-600 bg-amber-100",
        purple: "text-purple-600 bg-purple-100",
    };

    return (
        <div className={`border rounded-2xl p-6 transition-all hover:shadow-md ${colors[color]}`}>
            <div className="flex items-center space-x-3 mb-4">
                <div className={`p-2 rounded-lg ${iconColors[color]}`}>
                    {icon}
                </div>
                <h3 className="font-bold text-lg">{title}</h3>
            </div>
            <ul className="space-y-3">
                {data && data.length > 0 ? (
                    data.map((item, i) => (
                        <li key={i} className="flex items-start space-x-2 text-sm leading-relaxed opacity-90">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                            <span>{item}</span>
                        </li>
                    ))
                ) : (
                    <li className="text-sm opacity-50 italic">No specific insights available for this category.</li>
                )}
            </ul>
        </div>
    );
};

export default AIRecommendations;
