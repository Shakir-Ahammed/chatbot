import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { logout } from '../services/auth';
import { LayoutDashboard, LogOut, User } from 'lucide-react';

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:block">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-indigo-600">ChatFlow</h1>
        </div>
        <nav className="mt-6 px-4 space-y-2">
          <Link 
            to="/admin/dashboard" 
            className="flex items-center gap-3 px-4 py-3 text-slate-700 bg-indigo-50 rounded-xl font-medium"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link 
            to="/admin/profile" 
            className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl font-medium transition-colors"
          >
            <User size={20} />
            Profile
          </Link>
        </nav>
        <div className="absolute bottom-0 w-64 p-4 border-t border-slate-100">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl font-medium w-full transition-colors"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-white border-b border-slate-200 p-4 md:hidden flex justify-between items-center">
          <h1 className="text-xl font-bold text-indigo-600">ChatFlow</h1>
          <button onClick={handleLogout} className="text-slate-600">
            <LogOut size={20} />
          </button>
        </header>
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
