import { useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

const TransactionForm = ({ accountId, type }) => {
  const [amount, setAmount] = useState('');

  const handleSubmit = async () => {
    // Calling endpoints from TransactionController
    const endpoint = type === 'DEPOSIT' ? '/transactions/deposit' : '/transactions/withdraw';
    await api.post(endpoint, { accountId, amount });
    toast.success(`{type} Succesfully`)
  };

  return (
    <div className="mt-4 p-4 border rounded">
      <h4 className="font-semibold">{type} Funds</h4>
      <input 
        type="number" 
        className="border p-2 mr-2" 
        onChange={(e) => setAmount(e.target.value)} 
      />
      <button onClick={handleSubmit} className="bg-blue-600 text-white p-2 rounded">
        Submit
      </button>
    </div>
  );
};