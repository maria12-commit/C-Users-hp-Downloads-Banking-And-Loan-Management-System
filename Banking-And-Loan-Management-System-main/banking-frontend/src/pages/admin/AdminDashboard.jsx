import { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const userName = user?.fullName || 'Admin';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/admin/overview', label: 'Overview' },
    { to: '/admin/loans', label: 'Loan Applications' },
    { to: '/admin/users', label: 'Manage Users' },
    { to: '/admin/reports', label: 'System Reports' },
    { to: '/admin/accounts', label: 'Manage Accounts' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">

      {/* Mobile Hamburger Menu */}
      <button
        className="md:hidden p-3 fixed z-50 top-3 left-3 text-slate-700 bg-white rounded-xl shadow-md border border-gray-100 active:scale-95 transition"
        onClick={() => setSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        )}
      </button>

      {/* Overlay for mobile when sidebar is open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:relative z-40 w-64 h-full bg-gradient-to-b from-slate-900 to-slate-800 text-white flex flex-col shadow-2xl
        transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
      `}>
        <div className="p-6 border-b border-slate-700/60 mt-12 md:mt-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-900/30">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-base font-semibold truncate">{userName}</p>
              <p className="text-xs text-slate-400">Administrator</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 mt-4 overflow-y-auto" onClick={() => setSidebarOpen(false)}>
          <ul className="space-y-1 px-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-slate-700/60">
          <button
            onClick={handleLogout}
            className="w-full bg-gradient-to-r from-red-600 to-rose-600 py-2.5 rounded-xl font-medium text-sm hover:from-red-500 hover:to-rose-500 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-red-900/20"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 py-4 px-4 md:px-8 flex justify-between items-center sticky top-0 z-20">
          <h1 className="text-xl font-semibold text-gray-800 ml-10 md:ml-0">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="hidden md:block text-sm font-medium text-gray-500">Welcome, {userName}</span>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
              {userName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;