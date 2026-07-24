import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { Car, Mail, Phone, MapPin, Send, ShieldCheck } from 'lucide-react';

const Footer = () => {
  const { darkMode } = useContext(AppContext);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer
      className={`border-t transition-colors duration-300 ${
        darkMode ? 'bg-slate-950 border-white/5 text-slate-400' : 'bg-slate-900 border-black/5 text-slate-350'
      }`}
    >
      {/* Upper Grid Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2 text-2xl font-bold tracking-tight">
              <div className="bg-brand-orange text-white p-2 rounded-xl">
                <Car size={24} className="transform -scale-x-100" />
              </div>
              <span className="text-white font-display">
                Velo<span className="text-brand-orange">Rent</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              VeloRent is a premium vehicle rental service. We offer a curated fleet of modern sedans, luxury executive coaches, SUVs, and high-octane sports cars for elite travel comfort.
            </p>
            {/* Social icons */}
            <div className="flex items-center space-x-4">
              {[
                { 
                  Icon: (props) => (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" {...props}>
                      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                    </svg>
                  ), 
                  url: 'https://facebook.com' 
                },
                { 
                  Icon: (props) => (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" {...props}>
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  ), 
                  url: 'https://twitter.com' 
                },
                { 
                  Icon: (props) => (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" {...props}>
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  ), 
                  url: 'https://instagram.com' 
                },
                { 
                  Icon: (props) => (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" {...props}>
                      <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                    </svg>
                  ), 
                  url: 'https://linkedin.com' 
                },
              ].map(({ Icon, url }, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-brand-orange text-white transition-colors flex items-center justify-center p-2.5"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>


          {/* Quick links */}
          <div className="space-y-6">
            <h4 className="text-white font-semibold text-lg font-display">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home Directory', path: '/' },
                { name: 'Browse Vehicles', path: '/cars' },
                { name: 'About VeloRent', path: '/about' },
                { name: 'Contact Representatives', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm hover:text-brand-orange transition-colors duration-205 flex items-center hover:translate-x-1 transform transition-transform"
                  >
                    <span className="mr-1.5 text-brand-orange">/</span> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-white font-semibold text-lg font-display">Fleet Categories</h4>
            <ul className="space-y-3">
              {[
                { name: 'Sports & Track Edition', path: '/cars?category=Sports' },
                { name: 'Luxury Executive Sedan', path: '/cars?category=Luxury' },
                { name: 'Rugged Offroad Utility', path: '/cars?category=SUV' },
                { name: 'Fuel-Efficient Hatchbacks', path: '/cars?category=Hatchback' },
              ].map((cat) => (
                <li key={cat.name}>
                  <Link
                    to={cat.path}
                    className="text-sm hover:text-brand-orange transition-colors duration-205 flex items-center hover:translate-x-1 transform transition-transform"
                  >
                    <span className="mr-1.5 text-brand-orange">//</span> {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Input */}
          <div className="space-y-6">
            <h4 className="text-white font-semibold text-lg font-display">Special Promotions</h4>
            <p className="text-sm">
              Subscribe to get seasonal rental coupons, early access luxury models, and mileage perks.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email adress..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-800 text-white placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-brand-orange text-sm"
              />
              <button
                type="submit"
                className="bg-brand-orange hover:bg-brand-orange-hover text-white px-4 rounded-xl flex items-center justify-center transition-colors"
              >
                <Send size={16} />
              </button>
            </form>
            {subscribed && (
              <div className="flex items-center space-x-2 text-emerald-400 text-xs">
                <ShieldCheck size={16} />
                <span>Thank you! Discount voucher sent to email.</span>
              </div>
            )}
          </div>
        </div>

        {/* Mid-Border Details */}
        <hr className="border-slate-800 my-12" />

        {/* Lower Row Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-slate-800 rounded-lg text-brand-orange">
              <MapPin size={18} />
            </div>
            <div>
              <p className="text-white font-medium">Headquarters</p>
              <p className="text-xs">100 Premium Plaza, Beverly Hills, CA</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-slate-800 rounded-lg text-brand-orange">
              <Phone size={18} />
            </div>
            <div>
              <p className="text-white font-medium">Support Hotline</p>
              <p className="text-xs">+1 (555) VELO-RENT</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-slate-800 rounded-lg text-brand-orange">
              <Mail size={18} />
            </div>
            <div>
              <p className="text-white font-medium">Email Inquiries</p>
              <p className="text-xs">booking@velorent.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Copy area */}
      <div className="bg-slate-950 py-6 text-xs transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} VeloRent International LLC. All rights scheduled.</p>
          <div className="flex items-center space-x-6">
            <Link to="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-white transition-colors">Terms of Rental</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Local Guides</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
