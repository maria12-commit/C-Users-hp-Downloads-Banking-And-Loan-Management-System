import { useEffect, useState } from 'react';
import api from '../../api/api';

const RepaymentSidebar = ({ loanId, onClose }) => {
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    // Fetches the specific schedule from your @GetMapping("/loan/{loanId}")
    api.get(`/repayments/loan/${loanId}`)
      .then(res => setSchedules(res.data))
      .catch(err => console.error("Fetch failed", err));
  }, [loanId]);

  const handlePay = async (id) => {
    // Calls your @PutMapping("/pay/{id}")
    await api.put(`/repayments/pay/${id}`);
    // Refresh the list after payment
    setSchedules(prev => prev.map(s => s.id === id ? {...s, status: 'PAID'} : s));
  };

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl p-6 transform transition-transform">
      <button onClick={onClose} className="mb-4 text-red-500">Close</button>
      <h3 className="font-bold text-lg mb-4">Payment Schedule</h3>
      
      <div className="space-y-2">
        {schedules.map(s => (
          <div key={s.id} className="p-3 border rounded flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-500">{s.dueDate}</p>
              <p className="font-bold">${s.amountDue}</p>
            </div>
            {s.status === 'PENDING' ? (
              <button 
                onClick={() => handlePay(s.id)}
                className="bg-green-500 text-white px-3 py-1 rounded text-sm"
              >
                Pay Now
              </button>
            ) : (
              <span className="text-green-600 font-bold">PAID</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RepaymentSidebar;