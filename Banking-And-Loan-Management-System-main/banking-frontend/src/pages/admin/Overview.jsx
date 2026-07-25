import { useEffect, useState } from 'react';
import api from '../../api/api';
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';

const Overview = () => {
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


    console.log("LOANS:", loanRes?.data);
    console.log("ACCOUNTS:", accRes?.data);
    console.log("USERS:", userRes?.data);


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

    console.error("Total Error fetching stats:", error);

  }
};

  const cards = [
    {
      title: 'Total Loans',
      value: stats.loans,
      accent: 'bg-blue-500',
      ring: 'ring-blue-100',
      tint: 'bg-blue-50 text-blue-600',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <line x1="7" y1="9" x2="17" y2="9" />
          <line x1="7" y1="13" x2="13" y2="13" />
        </svg>
      )
    },
    {
      title: 'Total Accounts',
      value: stats.accounts,
      accent: 'bg-indigo-500',
      ring: 'ring-indigo-100',
      tint: 'bg-indigo-50 text-indigo-600',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      )
    },
    {
      title: 'Loan Officers',
      value: stats.officers,
      accent: 'bg-purple-500',
      ring: 'ring-purple-100',
      tint: 'bg-purple-50 text-purple-600',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    },
    {
      title: 'Approved Loans',
      value: stats.approved,
      accent: 'bg-emerald-500',
      ring: 'ring-emerald-100',
      tint: 'bg-emerald-50 text-emerald-600',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      )
    },
    {
      title: 'Rejected Loans',
      value: stats.rejected,
      accent: 'bg-rose-500',
      ring: 'ring-rose-100',
      tint: 'bg-rose-50 text-rose-600',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      )
    },
    {
      title: 'Pending Loans',
      value: stats.pending,
      accent: 'bg-amber-500',
      ring: 'ring-amber-100',
      tint: 'bg-amber-50 text-amber-600',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      )
    },
  ];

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
    <div className="p-6 lg:p-8 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          <span className="text-xs font-semibold tracking-wide text-slate-400 uppercase">Dashboard</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">System Overview</h2>
        <p className="text-sm text-slate-500 mt-1">A snapshot of your platform's current activity</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="group relative bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-slate-300 transition-all duration-300"
          >
            <div className={`absolute top-0 left-5 right-5 h-0.5 rounded-full ${card.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ring-4 ${card.tint} ${card.ring}`}>
                {card.icon}
              </div>
            </div>
            <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wide">{card.title}</h3>
            <p className="text-3xl font-bold text-slate-900 mt-1 tabular-nums">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Loan Status Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-base font-semibold text-slate-900">Loan Status Breakdown</h3>
          </div>
          <p className="text-sm text-slate-500 mb-4">Approved vs Rejected vs Pending</p>

          {stats.loans === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M9 15a3 3 0 0 0 6 0" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
              <p className="text-sm text-slate-400">No loan data yet</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={64}
                  outerRadius={96}
                  paddingAngle={4}
                  cornerRadius={6}
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                    fontSize: 13
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  iconType="circle"
                  wrapperStyle={{ fontSize: 13, color: '#475569' }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Platform Totals */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900 mb-1">Platform Totals</h3>
          <p className="text-sm text-slate-500 mb-4">Loans, accounts, and officers compared</p>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData} barCategoryGap="35%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="name"
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
              />
              <YAxis
                stroke="#94a3b8"
                fontSize={12}
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                  fontSize: 13
                }}
              />
              <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} maxBarSize={56} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

export default Overview;