import { useState } from 'react';
import RepaymentSidebar from './RepaymentSidebar';

const LoanDashboard = ({ loans }) => {
  const [selectedLoanId, setSelectedLoanId] = useState(null);

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">My Loans</h2>
      {loans.map(loan => (
        <div key={loan.id} className="p-4 border rounded mb-2 flex justify-between">
          <span>Loan #{loan.id} - ${loan.amount}</span>
          <button 
            onClick={() => setSelectedLoanId(loan.id)}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            View Schedule
          </button>
        </div>
      ))}

      {/* The Sidebar conditionally renders based on selection */}
      {selectedLoanId && (
        <RepaymentSidebar 
          loanId={selectedLoanId} 
          onClose={() => setSelectedLoanId(null)} 
        />
      )}
    </div>
  );
};