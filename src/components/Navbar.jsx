import React, { useState, useEffect, useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { Menu, X, Moon, Sun, Car, User, LogOut, Heart } from 'lucide-react';

const Navbar = () => {
  const { darkMode, toggleDarkMode, user, logoutUser, favorites } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  // Scroll effect on background opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Browse Cars', path: '/cars' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 shadow-lg ' + (darkMode ? 'glass-dark border-b border-white/5' : 'glass-light border-b border-black/5')
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold tracking-tight">
            <div className="bg-brand-orange text-white p-2 rounded-xl">
              <Car size={24} className="transform -scale-x-100" />
            </div>
            <span className={`${darkMode ? 'text-white' : 'text-slate-900'} font-display`}>
              Velo<span className="text-brand-orange">Rent</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-brand-orange font-semibold'
                      : darkMode
                      ? 'text-slate-300 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Wishlist Link */}
            <Link
              to="/dashboard"
              className={`p-2 rounded-lg relative transition-colors ${
                darkMode ? 'hover:bg-slate-800 text-slate-300 hover:text-white' : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              <Heart size={20} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-slate-800 text-yellow-400' : 'hover:bg-slate-100 text-slate-600'
              }`}
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Simulated Auth Check */}
            {user ? (
              <div className="flex items-center space-x-3">
                <Link
                  to="/dashboard"
                  className={`flex items-center space-x-2 text-sm font-medium ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-indigo-600/30 text-indigo-400 flex items-center justify-center font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <span className="hidden lg:inline">{user.name.split(' ')[0]}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className={`p-2 rounded-lg transition-colors ${
                    darkMode ? 'hover:bg-slate-800 text-red-400' : 'hover:bg-slate-100 text-red-600'
                  }`}
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    darkMode ? 'text-slate-350 hover:text-white' : 'text-slate-650 hover:text-slate-900'
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="bg-brand-orange hover:bg-brand-orange-hover text-white text-sm font-medium px-4 py-2 rounded-xl transition-all hover:shadow-[0_4px_12px_rgba(255,77,28,0.25)]"
                >
                  Book Now
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Buttons */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg ${
                darkMode ? 'text-yellow-400' : 'text-slate-600'
              }`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg ${
                darkMode ? 'text-white hover:bg-slate-800' : 'text-slate-900 hover:bg-slate-100'
              }`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className={`md:hidden absolute top-full left-0 w-full shadow-xl transition-transform duration-300 border-t ${
          darkMode ? 'glass-dark border-white/5 text-white' : 'glass-light border-black/5 text-slate-900'
        }`}>
          <div className="px-4 py-5 space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block text-base font-medium px-3 py-2 rounded-lg ${
                    isActive
                      ? 'bg-brand-orange/10 text-brand-orange'
                      : darkMode
                      ? 'hover:bg-slate-800'
                      : 'hover:bg-slate-100'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            
            {/* Wishlist Link inside Drawer */}
            <Link
              to="/dashboard"
              onClick={() => setIsOpen(false)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
                darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
              }`}
            >
              <Heart size={20} className="text-red-500" />
              <span>Favorites ({favorites.length})</span>
            </Link>
            
            <hr className={darkMode ? 'border-white/5' : 'border-black/5'} />
            
            {user ? (
              <div className="space-y-2 px-3 pt-2">
                <div className="flex items-center space-x-3 pb-2">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{user.name}</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{user.email}</p>
                  </div>
                </div>
                <Link
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center px-4 py-2 border rounded-xl text-sm"
                >
                  User Dashboard
                </Link>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-center px-4 py-2 bg-red-650/15 text-red-500 rounded-xl text-sm border border-red-500/20"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col space-y-2 pt-2 px-3">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className={`text-center py-2.5 rounded-xl border text-sm font-medium ${
                    darkMode ? 'border-white/10 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-55'
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="text-center py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white rounded-xl text-sm font-medium"
                >
                  Book Now
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
