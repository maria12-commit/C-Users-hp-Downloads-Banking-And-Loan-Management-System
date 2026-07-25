import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";

const MyLoans = () => {

    const [loans, setLoans] = useState([]);
    const [payingId, setPayingId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);
    const [selectedLoanId, setSelectedLoanId] = useState(null);
    const [repaymentSchedules, setRepaymentSchedules] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        if (user?.userId) {
            fetchLoans();
        }
    }, [user?.userId]);

    const fetchLoans = async () => {
        try {

            const userId = user?.userId;

            if (!userId) {
                console.error("User ID not found");
                return;
            }

            const response = await api.get(`/loans/user/${userId}`);

            setLoans(response.data);

        } catch (error) {
            console.error(error);
        }
    };

    const fetchRepaymentSchedule = async (loanId) => {
        try {
            const res = await api.get(`/repayments/loan/${loanId}`);
            setRepaymentSchedules(res.data);
        } catch (err) {
            console.error("Error fetching repayment schedule:", err);
            setRepaymentSchedules([]);
        }
    };

    const toggleLoanDetails = (loanId) => {
        if (selectedLoanId === loanId) {
            setSelectedLoanId(null);
            setRepaymentSchedules([]);
        } else {
            setSelectedLoanId(loanId);
            fetchRepaymentSchedule(loanId);
        }
    };

    const handlePayLoan = async (loanId, loanNumber) => {

        const confirmPay = window.confirm(
            `Confirm payment for loan ${loanNumber}?`
        );

        if (!confirmPay) return;

        try {

            setPayingId(loanId);

            await api.put(`/loans/${loanId}/pay`);

            toast.success("Loan marked as paid");

            fetchLoans();
            if (selectedLoanId === loanId) {
                fetchRepaymentSchedule(loanId);
            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to process payment"
            );

        } finally {

            setPayingId(null);

        }

    };

    const handleDeleteLoan = async (loanId, loanNumber) => {

        const confirmDelete = window.confirm(
            `Delete rejected loan ${loanNumber}? This cannot be undone.`
        );

        if (!confirmDelete) return;

        try {

            setDeletingId(loanId);

            await api.delete(`/loans/${loanId}`);

            toast.success("Loan deleted");

            fetchLoans();
            if (selectedLoanId === loanId) {
                setSelectedLoanId(null);
                setRepaymentSchedules([]);
            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to delete loan"
            );

        } finally {

            setDeletingId(null);

        }

    };

    const statusStyles = {
        APPROVED: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
        REJECTED: "bg-red-50 text-red-700 ring-1 ring-red-200",
        PENDING: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
        PAID: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
    };


    return (
        
        <div className="min-h-screen bg-gray-50 p-4 md:p-6">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                            My Loans
                        </h2>

                        <p className="text-gray-500 mt-1 text-sm">
                            View your loan applications and repayment details
                        </p>
                    </div>

                    <button
                        onClick={fetchLoans}
                        className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-medium px-4 py-2.5 rounded-xl shadow-md shadow-indigo-900/10 active:scale-[0.98] transition-all duration-200 w-full sm:w-auto"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="23 4 23 10 17 10" />
                            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                        </svg>
                        Refresh Loans
                    </button>
                </div>


                {/* Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">


                    {loans.length === 0 ? (

                        <div className="p-16 text-center flex flex-col items-center">

                            <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="16" rx="2" />
                                    <line x1="7" y1="9" x2="17" y2="9" />
                                    <line x1="7" y1="13" x2="13" y2="13" />
                                </svg>
                            </div>

                            <h3 className="text-lg font-semibold text-gray-700">
                                No Loans Found
                            </h3>

                            <p className="text-gray-500 mt-1 text-sm">
                                You have not applied for any loans yet.
                            </p>

                        </div>

                    ) : (

                        <div>
                            <div className="overflow-x-auto">

                                <table className="w-full text-left">

                                    <thead className="bg-gray-50 border-b border-gray-100">

                                        <tr>
                                            <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                                Loan No
                                            </th>

                                            <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                                Amount
                                            </th>

                                            <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                                Status
                                            </th>

                                            <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                                Interest
                                            </th>

                                            <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                                Total Repayment
                                            </th>

                                            <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide text-center">
                                                Action
                                            </th>
                                        </tr>

                                    </thead>


                                    <tbody className="divide-y divide-gray-50">

                                        {loans.map((loan) => (

                                            <React.Fragment key={loan.loanId}>
                                                <tr
                                                    className="hover:bg-gray-50/70 transition-colors cursor-pointer"
                                                    onClick={() => toggleLoanDetails(loan.loanId)}
                                                >

                                                    <td className="px-5 py-4 font-medium text-gray-800">
                                                        {loan.loanNumber}
                                                    </td>


                                                    <td className="px-5 py-4 text-gray-600">
                                                        ${loan.loanAmount}
                                                    </td>


                                                    <td className="px-5 py-4">

                                                        <span
                                                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[loan.status] || "bg-gray-100 text-gray-600"}`}
                                                        >
                                                            {loan.status}
                                                        </span>

                                                    </td>


                                                    <td className="px-5 py-4 text-gray-600">
                                                        {loan.interestRate}%
                                                    </td>


                                                    <td className="px-5 py-4 font-semibold text-indigo-700">
                                                        ${loan.totalRepayment}
                                                    </td>


                                                    <td className="px-5 py-4 text-center" onClick={(e) => e.stopPropagation()}>

                                                        <div className="flex items-center justify-center gap-2">

                                                            {loan.status === "APPROVED" && (
                                                                <button
                                                                    onClick={() => handlePayLoan(loan.loanId, loan.loanNumber)}
                                                                    disabled={payingId === loan.loanId}
                                                                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium text-sm px-4 py-2 rounded-xl shadow-sm shadow-green-900/10 active:scale-[0.98] transition-all duration-200"
                                                                >
                                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                        <rect x="1" y="4" width="22" height="16" rx="2" />
                                                                        <line x1="1" y1="10" x2="23" y2="10" />
                                                                    </svg>
                                                                    {payingId === loan.loanId ? "Processing..." : "Pay"}
                                                                </button>
                                                            )}

                                                            {loan.status === "PAID" && (
                                                                <span className="inline-flex items-center gap-1 text-blue-600 text-sm font-medium">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                        <polyline points="20 6 9 17 4 12" />
                                                                    </svg>
                                                                    Paid
                                                                </span>
                                                            )}

                                                            {loan.status === "PENDING" && (
                                                                <span className="text-gray-400 text-sm">—</span>
                                                            )}

                                                            {loan.status === "REJECTED" && (
                                                                <button
                                                                    onClick={() => handleDeleteLoan(loan.loanId, loan.loanNumber)}
                                                                    disabled={deletingId === loan.loanId}
                                                                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium text-sm px-4 py-2 rounded-xl shadow-sm shadow-red-900/10 active:scale-[0.98] transition-all duration-200"
                                                                >
                                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                        <polyline points="3 6 5 6 21 6" />
                                                                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                                                    </svg>
                                                                    {deletingId === loan.loanId ? "Deleting..." : "Delete"}
                                                                </button>
                                                            )}

                                                        </div>

                                                    </td>


                                                </tr>
                                                {selectedLoanId === loan.loanId && (
                                                    <tr>
                                                        <td colSpan={6} className="px-5 py-4 bg-gray-50/50">
                                                            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                                                <h4 className="text-lg font-semibold text-gray-800 mb-4">Repayment Schedule</h4>
                                                                {repaymentSchedules.length === 0 ? (
                                                                    <p className="text-gray-500 text-sm">No repayment schedule available yet.</p>
                                                                ) : (
                                                                    <div className="overflow-x-auto">
                                                                        <table className="min-w-full text-sm">
                                                                            <thead>
                                                                                <tr className="border-b border-gray-200">
                                                                                    <th className="text-left py-2 text-gray-600 font-semibold">Installment</th>
                                                                                    <th className="text-left py-2 text-gray-600 font-semibold">Due Date</th>
                                                                                    <th className="text-left py-2 text-gray-600 font-semibold">Amount</th>
                                                                                    <th className="text-left py-2 text-gray-600 font-semibold">Status</th>
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody>
                                                                                {repaymentSchedules.map((schedule) => (
                                                                                    <tr key={schedule.repaymentId} className="border-b border-gray-100 last:border-0">
                                                                                        <td className="py-2 text-gray-800">{schedule.installmentNumber}</td>
                                                                                        <td className="py-2 text-gray-600">{schedule.dueDate}</td>
                                                                                        <td className="py-2 text-gray-800 font-medium">${schedule.installmentAmount}</td>
                                                                                        <td className="py-2">
                                                                                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                                                                                schedule.paymentStatus === 'PAID' 
                                                                                                    ? 'bg-emerald-50 text-emerald-700' 
                                                                                                    : 'bg-gray-100 text-gray-600'
                                                                                            }`}>
                                                                                                {schedule.paymentStatus}
                                                                                            </span>
                                                                                        </td>
                                                                                    </tr>
                                                                                ))}
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )}
                                            </React.Fragment>

                                        ))}

                                    </tbody>

                                </table>

                            </div>
                        </div>

                    )}

                </div>

            </div>

        </div>
    );
};

export default MyLoans;
