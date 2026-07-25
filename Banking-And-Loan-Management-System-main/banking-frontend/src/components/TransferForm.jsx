import { useState, useEffect, useRef } from "react";
import api from "../api/api";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const TransferForm = () => {

  const [accounts, setAccounts] = useState([]);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    fromAccount: "",
    toAccount: "",
    amount: "",
    description: "Web Transfer"
  });
  const { user } = useAuth();
  const loadAccountErrorShownRef = useRef(false);

  useEffect(() => {
    loadAccountErrorShownRef.current = false;
    const controller = new AbortController();

    const loadAccounts = async () => {
      try {
        const userId = user?.userId;
        if (!userId) {
          console.log("No user found");
          return;
        }

        const response = await api.get(`/accounts/user/${userId}`, { signal: controller.signal });
        setAccounts(response.data);

        if (response.data.length > 0) {
          setFormData(prev => ({
            ...prev,
            fromAccount: response.data[0].accountNumber
          }));
        }
      } catch (error) {
        if (error?.code === 'ERR_CANCELED' || error?.name === 'AbortError') {
          return;
        }
        console.error("Error loading accounts:", error);
        if (!loadAccountErrorShownRef.current) {
          loadAccountErrorShownRef.current = true;
          const msg = error?.response?.data?.message
            || error?.response?.data?.error
            || error?.response?.data?.details
            || error?.response?.data?.reason
            || "Failed to load accounts";
          toast.error(msg, { toastId: `transfer-accounts-load-${user?.userId || 'anon'}` });
        }
      }
    };

    if (user?.userId) {
      loadAccounts();
    }

    return () => {
      controller.abort();
    };
  }, [user?.userId]);

  const validate = () => {
    const newErrors = {};

    if (!formData.fromAccount) {
      newErrors.fromAccount = "Please select sender account";
    }

    if (!formData.toAccount.trim()) {
      newErrors.toAccount = "Receiver account is required";
    }

    if (!formData.amount) {
      newErrors.amount = "Amount is required";
    } else if (Number(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTransfer = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      await api.post("/transactions/transfer", {
        fromAccount: formData.fromAccount,
        toAccount: formData.toAccount,
        amount: formData.amount,
        description: formData.description || "Web Transfer"
      });

      toast.success("Transfer successful!");

      setFormData({
        fromAccount: accounts[0]?.accountNumber || "",
        toAccount: "",
        amount: "",
        description: "Web Transfer"
      });
    } catch(error) {
      console.error(error);
      const msg = error?.response?.data?.message
        || error?.response?.data?.error
        || error?.response?.data?.details
        || error?.response?.data?.reason
        || "Transfer failed. Please check balance or account details.";
      toast.error(msg);
    }
  };

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });

    if(errors[field]){
      setErrors({
        ...errors,
        [field]: ""
      });
    }
  };

  return (
    <div className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Transfer Funds</h2>
        <p className="text-sm text-gray-500 mt-1">Send money to another account</p>
      </div>

      <form onSubmit={handleTransfer} className="space-y-5">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            From Account
          </label>
          <select
            className={`w-full px-4 py-3 rounded-lg border outline-none transition ${
              errors.fromAccount
                ? "border-red-500 focus:ring-2 focus:ring-red-200"
                : "border-gray-300 focus:ring-2 focus:ring-blue-300"
            }`}
            value={formData.fromAccount}
            onChange={(e) => handleChange("fromAccount", e.target.value)}
          >
            <option value="">Select account</option>
            {accounts.map(account => (
              <option
                key={account.accountId}
                value={account.accountNumber}
              >
                {account.accountNumber} — ${account.balance?.toFixed?.(2) ?? Number(account.balance).toFixed(2)} ({account.status})
              </option>
            ))}
          </select>
          {accounts.length > 0 && (
            <p className="text-xs text-gray-500 mt-1.5">
              Available balance: ${accounts.find(a => a.accountNumber === formData.fromAccount)?.balance?.toFixed?.(2)
                ?? Number(accounts.find(a => a.accountNumber === formData.fromAccount)?.balance || 0).toFixed(2)}
            </p>
          )}
          {errors.fromAccount && (
            <p className="text-red-500 text-sm mt-2">{errors.fromAccount}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            To Account
          </label>
          <input
            className={`w-full px-4 py-3 rounded-lg border outline-none transition ${
              errors.toAccount
                ? "border-red-500 focus:ring-2 focus:ring-red-200"
                : "border-gray-300 focus:ring-2 focus:ring-blue-300"
            }`}
            value={formData.toAccount}
            onChange={(e) => handleChange("toAccount", e.target.value)}
            placeholder="Receiver account number (e.g. ACC12345678)"
          />
          {errors.toAccount && (
            <p className="text-red-500 text-sm mt-2">{errors.toAccount}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
            <input
              type="number"
              step="0.01"
              className={`w-full pl-8 pr-4 py-3 rounded-lg border outline-none transition ${
                errors.amount
                  ? "border-red-500 focus:ring-2 focus:ring-red-200"
                  : "border-gray-300 focus:ring-2 focus:ring-blue-300"
              }`}
              value={formData.amount}
              onChange={(e) => handleChange("amount", e.target.value)}
              placeholder="0.00"
            />
          </div>
          {errors.amount && (
            <p className="text-red-500 text-sm mt-2">{errors.amount}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description (optional)
          </label>
          <input
            type="text"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-blue-300 transition"
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="What's this transfer for?"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white py-3 rounded-xl font-semibold shadow-md shadow-indigo-900/10 active:scale-[0.98] transition-all duration-200"
        >
          Transfer Funds
        </button>

      </form>
    </div>
  );
};

export default TransferForm;