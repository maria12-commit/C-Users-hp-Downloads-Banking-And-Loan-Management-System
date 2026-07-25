import { AuthProvider } from './context/AuthContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import LoginPage from './pages/auth/LoginPage';
import ProtectedRoute from './routes/ProtectedRoute';

import AdminDashboard from './pages/admin/AdminDashboard';
import UserDashboard from './pages/user/UserDashboard';

import AccountList from './pages/user/AccountList';
import TransactionHistory from './pages/user/TransactionHistory';
import LoanApplication from './pages/user/LoanApplication';

import LoanManagement from './pages/admin/LoanManagement';
import UserManagement from './pages/admin/UserManagement';
import Overview from './pages/admin/Overview';
import TransferForm from './components/TransferForm';
import SystemReports from './components/SystemReports';
import UserProfile from './components/UserProfile';
import LoanOfficerDashboard from './layouts/LoanOfficerDashboard';
import { ToastContainer } from 'react-toastify';
import AccountManagement from './pages/admin/AccountManagement';
import MyLoans from './pages/user/MyLoans';
import RegisterPage from './pages/auth/RegisterPage';

function App() {
  return (
    
    <AuthProvider>
       <ToastContainer position="top-right" autoClose={3000} />
      <BrowserRouter>
        <Routes>

          {/* Public */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* ADMIN */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRole="ADMIN">
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            <Route path="loans" element={<LoanManagement />} />
            <Route path='users' element ={<UserManagement/>}/>
            <Route path="overview" element={<Overview />} />
            <Route path='reports' element ={<SystemReports/>}/>
            <Route path="accounts" element={<AccountManagement />} 
            />
          </Route>

          {/* USER */}
          <Route
            path="/user/*"
            element={
              <ProtectedRoute allowedRole="CUSTOMER">
                <UserDashboard />
              </ProtectedRoute>
            }
          >
            <Route path="accounts" element={<AccountList />} />
            <Route path="transactions" element={<TransactionHistory />} />
            <Route path="loans" element={<LoanApplication />} />
            <Route path='transfer' element={<TransferForm/>}/>
            <Route path='profile' element={<UserProfile/>} />
            <Route path='my-loans' element={<MyLoans/>}/>
          </Route>


         <Route
  path="/officer/*"
  element={
    <ProtectedRoute allowedRole="LOAN_OFFICER">
      <LoanOfficerDashboard />
    </ProtectedRoute>
  }
>
  <Route path="overview" element={<Overview />} />
  <Route path="loans" element={<LoanManagement />} /> 
  <Route path="profile" element={<UserProfile />} />
</Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;