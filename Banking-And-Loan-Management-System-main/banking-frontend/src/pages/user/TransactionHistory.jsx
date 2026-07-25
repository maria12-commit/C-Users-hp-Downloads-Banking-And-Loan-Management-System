import { useEffect, useState } from "react";
import api from "../../api/api";
import { useAuth } from "../../context/AuthContext";

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const userId = user?.userId;

        if (!userId) {
          setError("User ID not found. Please log in again.");
          setLoading(false);
          return;
        }

        console.log("Fetching transactions for user:", userId);

        const response = await api.get(`/transactions/user/${userId}`);

        console.log("Transactions:", response.data);

        setTransactions(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Error fetching transactions:", err);

        if (err.response) {
          setError(err.response.data?.message || "Failed to load transactions.");
        } else {
          setError("Unable to connect to the server.");
        }
      } finally {
        setLoading(false);
      }
    };

    if (user?.userId) {
      fetchTransactions();
    }
  }, [user?.userId]);

  if (loading) {
    return (
      <div className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center py-20">
        <div className="w-10 h-10 border-3 border-gray-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 text-sm font-medium">Loading transaction history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 px-4 py-3.5 rounded-xl">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p className="font-medium text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
  <div className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border border-gray-100">

    <div className="mb-6">
      <h2 className="text-2xl font-bold text-gray-800">
        Transaction History
      </h2>
      <p className="text-sm text-gray-500 mt-1">
        A record of all your account activity
      </p>
    </div>


    {transactions.length === 0 ? (

      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <line x1="7" y1="9" x2="17" y2="9" />
            <line x1="7" y1="13" x2="13" y2="13" />
          </svg>
        </div>
        <p className="text-gray-500 font-medium">No transaction history found</p>
      </div>

    ) : (

      <div className="overflow-x-auto rounded-xl border border-gray-100">

        <table className="min-w-[900px] w-full border-collapse">

          <thead>

            <tr className="bg-gray-50 border-b border-gray-100">

              <th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Date
              </th>

              <th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Type
              </th>

              <th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Account
              </th>

              <th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Destination
              </th>

              <th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Description
              </th>

              <th className="p-3.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Amount
              </th>

            </tr>

          </thead>


          <tbody>

          {transactions.map((tx)=>(

            <tr 
              key={tx.transactionId}
              className="border-b border-gray-50 last:border-0 hover:bg-gray-50/70 transition-colors"
            >


              <td className="p-3.5 whitespace-nowrap text-gray-600 text-sm">

                {tx.transactionDate
                  ? new Date(tx.transactionDate)
                    .toLocaleString()
                  : "-"
                }

              </td>



              <td className="p-3.5">

                <span
                  className={
                    (tx.transactionType === "DEPOSIT" || tx.transactionType === "TRANSFER_IN")
                    ?
                    "inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                    :
                    "inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 ring-1 ring-red-200"
                  }
                >
                  {tx.transactionType}
                </span>

              </td>



              <td className="p-3.5 text-gray-700 font-medium text-sm">

                {tx.accountNumber}

              </td>



              <td className="p-3.5 text-gray-600 text-sm">

                {tx.destinationAccount || "-"}

              </td>



              <td className="p-3.5 text-gray-600 text-sm">

                {tx.description || "-"}

              </td>



              <td className="p-3.5 text-right whitespace-nowrap font-semibold text-gray-800">

                ${Number(tx.amount).toFixed(2)}

              </td>


            </tr>

          ))}


          </tbody>


        </table>

      </div>

    )}

  </div>
);
};

export default TransactionHistory;