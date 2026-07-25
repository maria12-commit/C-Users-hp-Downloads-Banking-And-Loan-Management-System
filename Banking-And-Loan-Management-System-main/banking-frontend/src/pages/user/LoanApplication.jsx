import { useState } from 'react';
import api from '../../api/api';
import { toast } from 'react-toastify';

const LoanApplication = () => {

  const [formData, setFormData] = useState({
    loanAmount: '',
    durationMonths: ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.loanAmount) {
      newErrors.loanAmount = "Loan amount is required";
    } else if (Number(formData.loanAmount) <= 0) {
      newErrors.loanAmount = "Loan amount must be greater than 0";
    }

    if (!formData.durationMonths) {
      newErrors.durationMonths = "Duration is required";
    } else if (Number(formData.durationMonths) <= 0) {
      newErrors.durationMonths = "Duration must be greater than 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });

    if (errors[field]) {
      setErrors({
        ...errors,
        [field]: ""
      });
    }
  };

  const handleLoanSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const payload = {
      loanAmount: parseFloat(formData.loanAmount),
      durationMonths: parseInt(formData.durationMonths)
    };

    try {
      await api.post('/loans', payload);

      toast.success("Loan applied successfully! Waiting for review.");

      setFormData({
        loanAmount: '',
        durationMonths: ''
      });
    } catch (error) {
      console.error("Error:", error);
      const msg = error?.response?.data?.message
        || error?.response?.data?.error
        || error?.response?.data?.details
        || error?.response?.data?.reason
        || "Failed to apply loan. Please try again.";
      toast.error(msg);
    }
  };

  return (
    <div className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Apply for a Loan</h2>
        <p className="text-sm text-gray-500 mt-1">
          Submit your loan application — our team will review it within 1-2 business days.
        </p>
      </div>

      <form onSubmit={handleLoanSubmit} className="space-y-5">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Loan Amount
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
            <input
              type="number"
              step="0.01"
              placeholder="Enter loan amount"
              className={`w-full pl-8 pr-4 py-3 rounded-lg border outline-none transition ${
                errors.loanAmount
                  ? "border-red-500 focus:ring-2 focus:ring-red-200"
                  : "border-gray-300 focus:ring-2 focus:ring-green-300"
              }`}
              value={formData.loanAmount}
              onChange={(e) => handleChange("loanAmount", e.target.value)}
            />
          </div>
          {errors.loanAmount && (
            <p className="text-red-500 text-sm mt-2">{errors.loanAmount}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Duration (Months)
          </label>
          <input
            type="number"
            min="1"
            placeholder="Number of months"
            className={`w-full px-4 py-3 rounded-lg border outline-none transition ${
              errors.durationMonths
                ? "border-red-500 focus:ring-2 focus:ring-red-200"
                : "border-gray-300 focus:ring-2 focus:ring-green-300"
            }`}
            value={formData.durationMonths}
            onChange={(e) => handleChange("durationMonths", e.target.value)}
          />
          {errors.durationMonths && (
            <p className="text-red-500 text-sm mt-2">{errors.durationMonths}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-3 rounded-xl font-semibold shadow-md shadow-green-900/10 active:scale-[0.98] transition-all duration-200"
        >
          Submit Application
        </button>

      </form>
    </div>
  );
};

export default LoanApplication;
