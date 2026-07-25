import { useEffect, useState } from 'react';
import api from '../../api/api';
import { useAuth } from '../../context/AuthContext';

const AccountList = () => {
  const [accounts, setAccounts] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const response = await api.get(`/accounts/user/${user.userId}`);
        setAccounts(response.data);
      } catch (error) {
        console.error("Error fetching accounts:", error);
      }
    };
    fetchAccounts();
  }, [user.userId]);

  const statusStyles = {
    ACTIVE: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    CLOSED: "bg-gray-100 text-gray-600 ring-1 ring-gray-200",
    BLOCKED: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  };

  return (
    <div className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-4xl mx-auto">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-800">My Accounts</h3>
        <p className="text-sm text-gray-500 mt-1">All accounts linked to your profile</p>
      </div>

      {/* Mobile View: Cards */}
      <div className="block md:hidden space-y-3">
        {accounts.map((acc) => (
          <div key={acc.accountId} className="border border-gray-100 rounded-xl p-4 bg-gray-50/60 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <line x1="7" y1="9" x2="17" y2="9" />
                  <line x1="7" y1="13" x2="13" y2="13" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500">Account Number</p>
                <p className="font-semibold text-gray-800">{acc.accountNumber}</p>
              </div>
            </div>
            <div className="flex justify-between items-center py-1.5 border-t border-gray-100">
              <span className="text-sm text-gray-500">Balance</span>
              <span className="text-blue-600 font-bold">${acc.balance}</span>
            </div>
            <div className="flex justify-between items-center py-1.5">
              <span className="text-sm text-gray-500">Status</span>
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[acc.status] || "bg-gray-100 text-gray-600"}`}>
                {acc.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop View: Table */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-gray-100">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="p-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Account Number</th>
              <th className="p-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Balance</th>
              <th className="p-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((acc) => (
              <tr key={acc.accountId} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/70 transition-colors">
                <td className="p-3.5 font-medium text-gray-800">{acc.accountNumber}</td>
                <td className="p-3.5 font-semibold text-blue-600">${acc.balance}</td>
                <td className="p-3.5">
                   <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[acc.status] || "bg-gray-100 text-gray-600"}`}>
                    {acc.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {accounts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <line x1="7" y1="9" x2="17" y2="9" />
              <line x1="7" y1="13" x2="13" y2="13" />
            </svg>
          </div>
          <p className="text-gray-600 font-semibold">No accounts found</p>
          <p className="text-sm text-gray-500 mt-2 max-w-md">
            Your account is being prepared. Restart the backend server so DataSeeder can create your first bank account, or sign out and re-login after the backend refreshes.
          </p>
        </div>
      )}
    </div>
  );
};
export default AccountList;