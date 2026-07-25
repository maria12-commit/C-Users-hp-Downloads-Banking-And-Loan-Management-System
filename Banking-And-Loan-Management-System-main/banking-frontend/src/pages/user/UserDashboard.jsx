import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';

const UserDashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const userName = user?.fullName || 'User';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/user/accounts', label: 'My Accounts' },
    { to: '/user/transactions', label: 'Transactions' },
    { to: '/user/transfer', label: 'Transfer Funds' },
    { to: '/user/loans', label: 'Apply Loan' },
    { to: '/user/my-loans', label: 'My Loans' },
    { to: '/user/profile', label: 'My Profile' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">

      {/* Mobile Toggle Button */}
      <button
        className="md:hidden p-3 fixed z-50 top-3 left-3 text-indigo-700 bg-white rounded-xl shadow-md border border-gray-100 active:scale-95 transition"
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
      <aside
        className={`
          fixed md:relative z-40 w-64 h-full bg-gradient-to-b from-slate-900 to-slate-800 text-white flex flex-col shadow-2xl
          transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <div className="p-6 border-b border-indigo-800/60 mt-12 md:mt-0">
          <div className="flex items-center gap-3">
            {/* <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-900/30">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <line x1="7" y1="9" x2="17" y2="9" />
                <line x1="7" y1="13" x2="13" y2="13" />
              </svg>
            </div> */}
            <p className="text-xl font-bold tracking-wide">BankApp</p>
          </div>
        </div>

        <nav
          className="flex-1 mt-4 overflow-y-auto"
          onClick={() => setSidebarOpen(false)}
        >
          <ul className="space-y-1 px-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-indigo-200 hover:text-white hover:bg-indigo-800/50 transition-all duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-indigo-800/60">
          <button
            onClick={handleLogout}
            className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 py-2.5 rounded-xl font-medium text-sm active:scale-[0.98] transition-all duration-200 shadow-lg shadow-red-900/20"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">

        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 py-4 px-4 md:px-8 flex justify-between items-center sticky top-0 z-20">
          <h2 className="text-lg md:text-xl font-bold text-gray-800 ml-10 md:ml-0">
            User Dashboard
          </h2>

          <div className="flex items-center space-x-3">
            <span className="hidden md:block text-gray-500 font-medium text-sm">
              Hello, {userName}
            </span>

            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold shadow-md">
              {userName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
};
export default UserDashboard;