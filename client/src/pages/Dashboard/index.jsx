import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Founder Dashboard</h1>
          <Link to="/" className="text-blue-600 hover:underline">Back to Home</Link>
        </header>
        <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center">
          <div className="p-8 border-2 border-dashed border-gray-300 rounded-lg text-gray-500">
            <h2 className="text-xl font-semibold mb-2">My Startups</h2>
            <p>Startup management, analytics, and validation scoring will be implemented in future stages.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
