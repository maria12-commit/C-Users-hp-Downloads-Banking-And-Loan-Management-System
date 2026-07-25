import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    try {
      const user = await login(email, password);

      toast.success(`Welcome back, ${user.fullName || 'User'}!`);

      const rawRole = typeof user.role === 'object' ? user.role?.roleName : user.role;
      const roleStr = String(rawRole || '').toUpperCase().replace('ROLE_', '');

      if (roleStr === 'ADMIN') {
        navigate('/admin/overview');
      } else if (roleStr === 'LOAN_OFFICER') {
        navigate('/officer/overview');
      } else {
        navigate('/user/accounts');
      }
    } catch (err) {
      const backendMsg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.response?.data?.details ||
        err?.response?.data?.reason;

      let msg;
      if (err?.response?.status === 401) {
        msg = backendMsg || 'Invalid email or password. Please check your credentials.';
      } else if (err?.response?.status === 0 || !err?.response) {
        msg =
          'Cannot reach the server. Make sure the backend is running on http://localhost:8080 and PostgreSQL is started on localhost:5432.';
      } else if (err?.response?.status >= 500) {
        msg = backendMsg || 'Server error. Please try again later.';
      } else {
        msg = backendMsg || 'Login failed. Please try again.';
      }
      toast.error(msg, { autoClose: 6000 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-50 px-4 py-8">
      <form
        onSubmit={handleLogin}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg border border-gray-100"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white text-2xl font-bold shadow-lg shadow-indigo-900/20 mb-4">
            B
          </div>
          <h2 className="text-3xl font-bold text-gray-800">
            Welcome back
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Sign in to access BankApp
          </p>
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="you@bank.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) {
                setErrors((prev) => ({
                  ...prev,
                  email: '',
                }));
              }
            }}
            className={`w-full px-4 py-3 rounded-lg border outline-none transition ${
              errors.email
                ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                : 'border-gray-300 focus:ring-2 focus:ring-indigo-300'
            }`}
          />

          {errors.email && (
            <p className="text-red-500 text-sm mt-2">
              {errors.email}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) {
                setErrors((prev) => ({
                  ...prev,
                  password: '',
                }));
              }
            }}
            className={`w-full px-4 py-3 rounded-lg border outline-none transition ${
              errors.password
                ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                : 'border-gray-300 focus:ring-2 focus:ring-indigo-300'
            }`}
          />

          {errors.password && (
            <p className="text-red-500 text-sm mt-2">
              {errors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 disabled:opacity-60 text-white py-3 rounded-xl font-semibold shadow-md shadow-indigo-900/10 active:scale-[0.98] transition-all duration-200"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        {/* Register link */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/register')}
            className="text-indigo-600 font-semibold hover:underline"
          >
            Create one
          </button>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
