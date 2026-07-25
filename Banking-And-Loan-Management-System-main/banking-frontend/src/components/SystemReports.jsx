import { useEffect, useState } from 'react';
import api from '../api/api';
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';

const SystemReports = () => {
  const [stats, setStats] = useState({
    loans: 0,
    accounts: 0,
    officers: 0,
    rejected: 0,
    approved: 0,
    pending: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {

      const results = await Promise.allSettled([
        api.get('/loans').catch(e => { console.error("LOANS ERROR:", e?.response?.data || e.message); return { data: [] }; }),
        api.get('/accounts').catch(e => { console.error("ACCOUNTS ERROR:", e?.response?.data || e.message); return { data: [] }; }),
        api.get('/users').catch(e => { console.error("USERS ERROR:", e?.response?.data || e.message); return { data: [] }; })
      ]);

      const loanRes = results[0]?.status === 'fulfilled' ? results[0].value : { data: [] };
      const accRes = results[1]?.status === 'fulfilled' ? results[1].value : { data: [] };
      const userRes = results[2]?.status === 'fulfilled' ? results[2].value : { data: [] };

      const allLoans = loanRes?.data || [];
      const allAccounts = accRes?.data || [];
      const allUsers = userRes?.data || [];

      setStats({
        loans: allLoans.length || 0,
        accounts: allAccounts.length || 0,
        officers: allUsers.filter(
          u => u && (u.role === 'LOAN_OFFICER' || u.role?.roleName === 'LOAN_OFFICER' || String(u.role) === 'LOAN_OFFICER')
        ).length || 0,
        rejected: allLoans.filter(
          l => l && (l.status === 'REJECTED' || l.status?.name === 'REJECTED' || String(l.status) === 'REJECTED')
        ).length || 0,
        approved: allLoans.filter(
          l => l && (l.status === 'APPROVED' || l.status?.name === 'APPROVED' || String(l.status) === 'APPROVED')
        ).length || 0,
        pending: allLoans.filter(
          l => l && (l.status === 'PENDING' || l.status?.name === 'PENDING' || String(l.status) === 'PENDING')
        ).length || 0
      });

    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const pieData = [
    { name: 'Approved', value: stats.approved, color: '#10b981' },
    { name: 'Rejected', value: stats.rejected, color: '#f43f5e' },
    { name: 'Pending', value: stats.pending, color: '#f59e0b' },
  ];

  const barData = [
    { name: 'Loans', value: stats.loans },
    { name: 'Accounts', value: stats.accounts },
    { name: 'Officers', value: stats.officers },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">

      {/* Loan Status Breakdown */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">Loan Status Breakdown</h3>
        <p className="text-sm text-gray-500 mb-4">Approved vs Rejected vs Pending</p>

        {stats.loans === 0 ? (
          <p className="text-gray-400 text-sm py-10 text-center">No loan data yet</p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={3}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Platform Totals */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">Platform Totals</h3>
        <p className="text-sm text-gray-500 mb-4">Loans, accounts, and officers compared</p>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default SystemReports;