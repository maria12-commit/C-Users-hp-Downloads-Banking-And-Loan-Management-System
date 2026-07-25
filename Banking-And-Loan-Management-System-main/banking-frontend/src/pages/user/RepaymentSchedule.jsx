import { useEffect, useState } from 'react';
import api from '../../api/api';

const RepaymentSchedule = ({ loanId }) => {
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    const fetchSchedules = async () => {
      const response = await api.get(`/repayments/loan/${loanId}`);
      setSchedules(response.data);
    };
    fetchSchedules();
  }, [loanId]);

  return (
    <div className="bg-white p-6 rounded shadow mt-6">
      <h3 className="text-xl font-bold mb-4">Repayment Schedule</h3>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="p-2">Installment</th>
            <th className="p-2">Due Date</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {schedules.map((item) => (
            <tr key={item.repaymentId} className="border-b">
              <td className="p-2">{item.installmentNumber}</td>
              <td className="p-2">{item.dueDate}</td>
              <td className="p-2">${item.installmentAmount}</td>
              <td className="p-2">{item.paymentStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};