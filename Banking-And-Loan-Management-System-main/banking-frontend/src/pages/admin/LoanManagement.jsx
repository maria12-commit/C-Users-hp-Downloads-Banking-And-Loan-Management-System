import { useEffect, useState } from 'react';
import api from '../../api/api';
import { toast } from 'react-toastify';

const LoanManagement = () => {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const response = await api.get('/loans');
      setLoans(response.data.filter(loan => loan.status === 'PENDING'));
    } catch (error) {
      toast.error("Failed to fetch loans", error);
    }
  };

  const handleAction = async (loanId, action) => {
    try {
      if (action === 'APPROVE') {
        await api.put(`/loans/${loanId}/approve`, { interestRate: 5.0 });
      } else {
        await api.put(`/loans/${loanId}/reject`); 
      }
      setLoans(loans.filter(loan => loan.loanId !== loanId));
    } catch (error) {
      console.error("Error:", error.response?.data);
    }
  };

  return (
    <div className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-4xl mx-auto">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-800">Pending Loan Applications</h3>
        <p className="text-sm text-gray-500 mt-1">Review and take action on loans awaiting approval</p>
      </div>

      {loans.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <p className="text-gray-500 font-medium">No pending loans</p>
          <p className="text-gray-400 text-sm mt-1">All caught up — nothing needs review right now.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {loans.map(loan => (
            <div 
              key={loan.loanId} 
              className="border border-gray-100 hover:border-gray-200 bg-gray-50/50 hover:bg-gray-50 rounded-xl p-4 md:p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-200"
            >
              {/* Loan Info */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <line x1="7" y1="9" x2="17" y2="9" />
                    <line x1="7" y1="13" x2="13" y2="13" />
                  </svg>
                </div>
                <div className="text-sm md:text-base">
                  <p className="font-semibold text-gray-800">Loan #{loan.loanNumber}</p>
                  <p className="text-gray-500 text-sm mt-0.5">
                    Amount: <span className="font-medium text-gray-700">${loan.loanAmount}</span>
                  </p>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-2 w-full md:w-auto">
                <button 
                  onClick={() => handleAction(loan.loanId, 'APPROVE')} 
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-medium px-4 py-2.5 rounded-xl shadow-sm shadow-green-900/10 active:scale-[0.98] transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Approve
                </button>
                <button 
                  onClick={() => handleAction(loan.loanId, 'REJECT')} 
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-medium px-4 py-2.5 rounded-xl shadow-sm shadow-red-900/10 active:scale-[0.98] transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LoanManagement;