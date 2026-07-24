import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { HelpCircle, ChevronRight, Home, AlertOctagon } from 'lucide-react';

const NotFound = () => {
  const { darkMode } = useContext(AppContext);

  return (
    <div className={`pt-16 min-h-screen flex items-center justify-center transition-colors duration-300 ${
      darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-slate-800'
    }`}>
      <div className="max-w-md w-full mx-auto px-6 py-16 text-center space-y-8 animate-fadeIn">
        {/* Animated Warning Emblem */}
        <div className="w-24 h-24 bg-brand-orange/10 text-brand-orange rounded-full flex items-center justify-center mx-auto border border-brand-orange/20 animate-pulse">
          <AlertOctagon size={48} />
        </div>

        <div className="space-y-3">
          <h1 className="text-6xl font-extrabold font-display text-brand-orange leading-none">404</h1>
          <h2 className="text-xl sm:text-2xl font-bold uppercase font-display tracking-wide">Route Undefined</h2>
          <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            The coordinates you requested do not correlate with our catalog depots. You may have typed an invalid URL or the model might have changed.
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col gap-3 max-w-xs mx-auto">
          <Link
            to="/"
            className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white text-center py-3.5 rounded-2xl block font-semibold text-sm shadow-md hover:shadow-[0_4px_16px_rgba(255,77,28,0.25)] transition-all flex items-center justify-center gap-1.5"
          >
            <Home size={15} /> Return to Safety
          </Link>
          
          <Link
            to="/cars"
            className={`w-full text-center py-3 rounded-2xl text-xs font-semibold border flex items-center justify-center gap-1 hover:border-brand-orange transition-colors ${
              darkMode ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'
            }`}
          >
            Browse Available Fleet <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
