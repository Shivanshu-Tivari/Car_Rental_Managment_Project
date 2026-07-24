import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { Mail, Lock, Car, Eye, EyeOff, ShieldCheck } from 'lucide-react';

const Login = () => {
  const { darkMode, loginUser } = useContext(AppContext);
  const navigate = useNavigate();

  // Inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Verification errors
  const [errorAlert, setErrorAlert] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorAlert('Please fill out all credentials fields.');
      return;
    }

    if (password.length < 6) {
      setErrorAlert('Password must consist of at least 6 characters.');
      return;
    }

    // Mock Login trigger
    loginUser(email, 'Dominic Toretto');
    navigate('/dashboard');
  };

  return (
    <div className={`pt-16 min-h-screen flex items-center justify-center transition-colors duration-300 ${
      darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-slate-800'
    }`}>
      <div className="max-w-md w-full mx-auto px-4 sm:px-6 py-12">
        
        {/* Outer Login Card */}
        <div className={`p-8 rounded-3xl border shadow-xl space-y-8 ${
          darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
        }`}>
          {/* Header identity */}
          <div className="text-center space-y-2">
            <Link to="/" className="inline-flex items-center space-x-2 text-2xl font-bold font-display">
              <div className="bg-brand-orange text-white p-2 rounded-xl">
                <Car size={20} className="transform -scale-x-100" />
              </div>
              <span className={darkMode ? 'text-white' : 'text-slate-900'}>
                Velo<span className="text-brand-orange">Rent</span>
              </span>
            </Link>
            <h2 className="text-xl font-bold uppercase tracking-wider font-display pt-2">Welcome Back</h2>
            <p className="text-slate-450 text-xs">Enter credentials to command your active rentals.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-5">
            {/* Email Address */}
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-slate-400">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <Mail size={16} />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                    darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                  }`}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs uppercase font-bold text-slate-400">Password</label>
                <a href="#reset" className="text-[10px] text-brand-orange font-bold uppercase tracking-wider hover:underline">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <Lock size={16} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-10 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                    darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300 font-sans'
                  }`}
                />
                {/* password peek button */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-brand-orange"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center space-x-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-brand-orange focus:ring-brand-orange accent-brand-orange cursor-pointer"
                />
                <span className="text-slate-400 font-medium">Keep me active</span>
              </label>
            </div>

            {/* Error banner */}
            {errorAlert && (
              <p className="text-red-500 text-xs font-semibold text-center bg-red-500/10 p-2.5 rounded-lg border border-red-500/15">
                {errorAlert}
              </p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white text-center py-3.5 rounded-2xl block font-semibold text-sm shadow-md hover:shadow-[0_4px_16px_rgba(255,77,28,0.25)] transition-all"
            >
              Sign In
            </button>
          </form>

          <hr className="border-slate-800/10" />

          {/* Alternative Signup link */}
          <p className="text-xs text-center text-slate-400 font-medium">
            First time using VeloRent?{' '}
            <Link to="/signup" className="text-brand-orange font-bold hover:underline">
              Create an Account
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
};

export default Login;
