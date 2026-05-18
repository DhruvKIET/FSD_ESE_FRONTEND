import React from 'react';
import AIRecommendations from '../components/AIRecommendations';

const RecommendationsPage = () => {
    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">AI Insights & Recommendations</h2>
            <AIRecommendations />
        </div>
    );
};

export default RecommendationsPage;
