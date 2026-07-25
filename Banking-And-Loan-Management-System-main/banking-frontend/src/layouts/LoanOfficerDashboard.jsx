import { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoanOfficerDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false); // Toggle state for mobile

  const closeSidebar = () => setIsOpen(false);

  return (
    <div className="flex h-screen bg-gray-50">
      
      {/* Mobile Toggle Button */}
      <button 
        className="md:hidden p-4 fixed z-20"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed md:relative z-10 w-64 h-full bg-slate-900 text-white p-6 flex flex-col justify-between
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
      `}>
        <div>
          <h2 className="text-xl font-bold mb-8 mt-10 md:mt-0">Loan Office</h2>
          <nav className="space-y-4" onClick={closeSidebar}>
            <Link to="/officer/overview" className="block p-2 hover:bg-slate-700 rounded">Overview</Link>
            <Link to="/officer/loans" className="block p-2 hover:bg-slate-700 rounded">Loan Requests</Link>
            <Link to="/officer/profile" className="block p-2 hover:bg-slate-700 rounded">My Profile</Link>
          </nav>
        </div>

        <button 
          onClick={() => { logout(); navigate('/'); }} 
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition duration-200"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto w-full">
        <Outlet />
      </main>
    </div>
  );
};
export default LoanOfficerDashboard;