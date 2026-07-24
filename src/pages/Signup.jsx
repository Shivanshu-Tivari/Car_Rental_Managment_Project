import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { Mail, Lock, User, Phone, Car, Eye, EyeOff, ShieldCheck } from 'lucide-react';

const Signup = () => {
  const { darkMode, signupUser } = useContext(AppContext);
  const navigate = useNavigate();

  // Inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [errorAlert, setErrorAlert] = useState('');

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setErrorAlert('');

    if (!name.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      setErrorAlert('Please complete all form fields.');
      return;
    }

    if (password.length < 6) {
      setErrorAlert('Password must consist of at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorAlert('Passwords do not match. Please verify your entries.');
      return;
    }

    // Mock register
    signupUser(name, email, phone);
    navigate('/dashboard');
  };

  return (
    <div className={`pt-16 min-h-screen flex items-center justify-center transition-colors duration-300 ${
      darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-slate-800'
    }`}>
      <div className="max-w-md w-full mx-auto px-4 sm:px-6 py-10">
        
        {/* Outer card */}
        <div className={`p-8 rounded-3xl border shadow-xl space-y-7 ${
          darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-202'
        }`}>
          {/* Header */}
          <div className="text-center space-y-2">
            <Link to="/" className="inline-flex items-center space-x-2 text-2xl font-bold font-display">
              <div className="bg-brand-orange text-white p-2 rounded-xl">
                <Car size={20} className="transform -scale-x-100" />
              </div>
              <span className={darkMode ? 'text-white' : 'text-slate-900'}>
                Velo<span className="text-brand-orange">Rent</span>
              </span>
            </Link>
            <h2 className="text-xl font-bold uppercase tracking-wider font-display pt-2">Create Account</h2>
            <p className="text-slate-450 text-xs text-center">Bypass traditional line delays. Join VeloRent membership.</p>
          </div>

          {/* Form fields */}
          <form onSubmit={handleSignupSubmit} className="space-y-4">
            
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-400">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <User size={15} />
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Connor O'Brien"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-brand-orange ${
                    darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                  }`}
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-400">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <Mail size={15} />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="connor@example.com"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-brand-orange ${
                    darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                  }`}
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-400">Phone Mobile</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <Phone size={15} />
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-brand-orange ${
                    darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                  }`}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-400">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <Lock size={15} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-brand-orange ${
                    darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300 font-sans'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-brand-orange"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-400">Confirm Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <Lock size={15} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-brand-orange ${
                    darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300 font-sans'
                  }`}
                />
              </div>
            </div>

            {/* Error alerts */}
            {errorAlert && (
              <p className="text-red-500 text-xs font-semibold text-center bg-red-500/10 p-2.5 rounded-lg border border-red-500/15">
                {errorAlert}
              </p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white text-center py-3.5 rounded-2xl block font-semibold text-sm shadow-md hover:shadow-[0_4px_16px_rgba(255,77,28,0.25)] transition-all pt-2.5"
            >
              Register & Login
            </button>
          </form>

          <hr className="border-slate-800/10" />

          {/* Login prompt */}
          <p className="text-xs text-center text-slate-400 font-medium">
            Already have an Account?{' '}
            <Link to="/login" className="text-brand-orange font-bold hover:underline">
              Sign In here
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
};

export default Signup;
