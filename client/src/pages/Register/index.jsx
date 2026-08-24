import React from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-4">Create an Account</h2>
        <p className="text-gray-600 mb-6">Join the Startup Validation Platform community.</p>
        <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 mb-6">
          Authentication functionality will be implemented in future stages.
        </div>
        <Link to="/" className="text-blue-600 hover:underline">Return to Home</Link>
      </div>
    </div>
  );
};

export default Register;
