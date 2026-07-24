import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = ({ paths = [] }) => {
  const { darkMode } = useContext(AppContext);

  return (
    <div className={`py-4 transition-colors duration-300 ${darkMode ? 'bg-slate-900 border-b border-white/5' : 'bg-slate-50 border-b border-black/5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center space-x-2 text-sm">
          <Link
            to="/"
            className={`flex items-center space-x-1 transition-colors ${
              darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-550 hover:text-slate-900'
            }`}
          >
            <Home size={15} />
            <span>Home</span>
          </Link>

          {paths.map((p, index) => {
            const isLast = index === paths.length - 1;
            return (
              <div key={index} className="flex items-center space-x-2">
                <ChevronRight size={14} className={darkMode ? 'text-slate-650' : 'text-slate-400'} />
                {isLast ? (
                  <span className={`font-semibold ${darkMode ? 'text-brand-orange' : 'text-brand-orange-hover'}`}>
                    {p.name}
                  </span>
                ) : (
                  <Link
                    to={p.path}
                    className={`transition-colors hover:underline ${
                      darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-550 hover:text-slate-900'
                    }`}
                  >
                    {p.name}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Breadcrumbs;
