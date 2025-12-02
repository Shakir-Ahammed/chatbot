import React, { useEffect, useState } from 'react';
import { getCurrentUser } from '../../services/auth';

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getCurrentUser();
        setUser(userData);
      } catch (error) {
        console.error('Failed to fetch user', error);
      }
    };
    fetchUser();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Dashboard</h1>
      
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-slate-500 text-sm font-medium mb-2">Total Conversations</h3>
          <p className="text-3xl font-bold text-slate-900">1,234</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-slate-500 text-sm font-medium mb-2">Active Bots</h3>
          <p className="text-3xl font-bold text-slate-900">3</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-slate-500 text-sm font-medium mb-2">Messages Today</h3>
          <p className="text-3xl font-bold text-slate-900">452</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Welcome back, {user?.name || 'User'}!</h2>
        <p className="text-slate-600">
          This is your protected dashboard. You can only see this if you are logged in.
        </p>
        <div className="mt-6 p-4 bg-slate-50 rounded-xl font-mono text-sm text-slate-600">
          User ID: {user?.id}<br/>
          Email: {user?.email}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
