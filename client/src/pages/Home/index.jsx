import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lightbulb, Users, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Home = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white shadow-sm py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-8 h-8 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">Startup Validation Platform</span>
        </div>
        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <span className="text-gray-600">Welcome, {user.name}</span>
              <Link to="/dashboard" className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium">Dashboard</Link>
              <button onClick={handleLogout} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-medium transition-colors">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium">Login</Link>
              <Link to="/register" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition-colors">Sign Up</Link>
            </>
          )}
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 md:px-12 py-16">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Validate your startup idea <br className="hidden md:block"/> before you build it.
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mb-10">
          Present your concepts to a community of early adopters, gather actionable feedback, and analyze validation metrics to ensure you're building something people actually want.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <Link to="/explore" className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg">
            Explore Ideas
          </Link>
          <Link to={user ? "/dashboard" : "/register"} className="px-8 py-4 bg-white text-gray-900 border border-gray-300 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors shadow-sm">
            {user ? "Go to Dashboard" : "Post Your Idea"}
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl w-full">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
            <div className="bg-blue-100 p-3 rounded-full mb-4">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Community Feedback</h3>
            <p className="text-gray-600 text-sm">Get insights from real users and fellow founders before writing a single line of code.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
            <div className="bg-green-100 p-3 rounded-full mb-4">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Validation Metrics</h3>
            <p className="text-gray-600 text-sm">Track interest levels, willingness to pay, and overall sentiment with built-in analytics.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
            <div className="bg-purple-100 p-3 rounded-full mb-4">
              <Lightbulb className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Refine Your Pitch</h3>
            <p className="text-gray-600 text-sm">Iterate on your value proposition based on direct feedback and validation scoring.</p>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Startup Validation Platform. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
