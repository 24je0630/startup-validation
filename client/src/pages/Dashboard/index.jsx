import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
        <h1 className="text-xl font-bold">Dashboard</h1>
        <div className="flex gap-4 items-center">
          <Link to="/profile" className="text-blue-600 hover:underline">Profile</Link>
          <button onClick={handleLogout} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300">Logout</button>
        </div>
      </header>
      <div className="max-w-6xl mx-auto w-full p-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <h2 className="text-2xl font-bold mb-2">Welcome back, {user?.name}!</h2>
          <p className="text-gray-600">Role: <span className="font-semibold">{user?.role}</span></p>
          <p className="text-gray-600">Credits: <span className="font-semibold">{user?.virtualCreditBalance}</span></p>
        </div>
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
