import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import carsData from '../data/cars.json';
import Breadcrumbs from '../components/Breadcrumbs';
import { Heart, Calendar, Clock, MapPin, User, LogOut, Trash2, Fuel, ShieldCheck, Compass, HelpCircle } from 'lucide-react';

const Dashboard = () => {
  const { darkMode, bookings, favorites, toggleFavorite, user, logoutUser, loginUser } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const handleGuestLogin = () => {
    loginUser('guest-driver@velorent.com', 'Dominic Toretto');
  };

  // Convert favorites IDs to full car details
  const wishlistedCars = carsData.filter((car) => favorites.includes(car.id));

  return (
    <div className={`pt-16 min-h-screen transition-colors duration-300 ${darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-slate-800'}`}>
      <Breadcrumbs paths={[{ name: 'Dashboard Portal', path: '/dashboard' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* If no user is logged in, show beautiful auth lock wall */}
        {!user ? (
          <div className="max-w-md mx-auto text-center py-16 space-y-6">
            <div className="w-20 h-20 bg-brand-orange/10 text-brand-orange rounded-full flex items-center justify-center mx-auto">
              <User size={36} />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold uppercase font-display">Dashboard Vault Locked</h2>
              <p className="text-slate-450 text-sm">
                Sign in or register a free VeloRent membership to view active reservations logs and saved catalogs.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                to="/login"
                className="bg-brand-orange hover:bg-brand-orange-hover text-white py-3.5 rounded-2xl block font-semibold text-sm transition-all"
              >
                Sign In to Member Space
              </Link>
              <button
                onClick={handleGuestLogin}
                className={`py-3.5 border rounded-2xl text-xs font-semibold hover:orange-500 transition-colors ${
                  darkMode ? 'border-white/10 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'
                }`}
              >
                Authorize instantly as Guest (One-Click)
              </button>
            </div>
          </div>
        ) : (
          // AUTHENICATED USER MAIN DASHBOARD PANEL
          <div className="space-y-10">
            
            {/* Header info badge */}
            <div className={`p-6 sm:p-8 rounded-3xl border flex flex-col md:flex-row items-center justify-between gap-6 ${
              darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-204'
            }`}>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-brand-orange/15 text-brand-orange flex items-center justify-center font-bold text-2xl font-display">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h2 className="text-2xl font-extrabold font-display leading-tight">{user.name}</h2>
                    <span className="bg-brand-orange/15 text-brand-orange text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-brand-orange/20">
                      Elite Driver
                    </span>
                  </div>
                  <p className="text-xs text-slate-450 mt-1">{user.email} • {user.phone}</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs px-6 py-2.5 rounded-2xl font-semibold hover:bg-red-500/20 transition-colors flex items-center gap-1.5"
              >
                <LogOut size={14} /> Member Logout
              </button>
            </div>

            {/* Dashboard Split - Active Bookings Left (Span 7), Wishlist Right (Span 5) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* LEFT: Bookings History log */}
              <div className="lg:col-span-7 space-y-6">
                <h3 className="text-xl font-bold font-display uppercase tracking-wider pb-2 border-b border-slate-700/10">
                  Rental Reservation History
                </h3>

                {bookings.length > 0 ? (
                  <div className="space-y-4">
                    {bookings.map((book) => (
                      <div
                        key={book.id}
                        className={`p-5 rounded-3xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                          darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
                        }`}
                      >
                        {/* Info details */}
                        <div className="flex items-start space-x-4">
                          <img
                            src={book.carImage}
                            alt={book.carName}
                            className="w-20 h-14 rounded-2xl object-cover flex-shrink-0"
                          />
                          <div className="space-y-1">
                            <div className="flex items-center space-x-1.5">
                              <span className="font-bold text-sm font-display leading-none">{book.carName}</span>
                              <span className="bg-slate-350/15 dark:bg-slate-750/30 text-slate-400 text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded">
                                {book.id}
                              </span>
                            </div>
                            <p className="text-xs text-slate-450 flex items-center gap-1">
                              <MapPin size={12} className="text-brand-orange" /> {book.pickupLocation}
                            </p>
                            <p className="text-xs text-slate-450 flex items-center gap-1">
                              <Calendar size={12} /> {book.pickupDate} to {book.dropDate} ({book.rentalDays} days)
                            </p>
                          </div>
                        </div>

                        {/* Cost & Status badge */}
                        <div className="text-right sm:border-l sm:pl-5 border-slate-700/10 w-full sm:w-auto">
                          <span className="text-lg font-extrabold text-brand-orange block font-display">
                            ${book.totalCost}
                          </span>
                          <span className="bg-emerald-500/15 text-emerald-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full inline-block mt-1">
                            Reserved
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  // EMPTY BOOKINGS STATE
                  <div className={`p-10 rounded-3xl border text-center space-y-6 ${
                    darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
                  }`}>
                    <div className="w-16 h-16 bg-slate-500/10 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                      <Clock size={28} />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-bold text-sm uppercase">No Active Reservations Logs</h4>
                      <p className="text-slate-450 text-xs max-w-xs mx-auto">
                        Invoices and reservation details will compile here dynamically after booking.
                      </p>
                    </div>
                    <Link
                      to="/cars"
                      className="bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-semibold px-6 py-2.5 rounded-xl inline-block"
                    >
                      Book Your First Car
                    </Link>
                  </div>
                )}
              </div>

              {/* RIGHT: Favorites Wishlist catalog */}
              <div className="lg:col-span-5 space-y-6">
                <h3 className="text-xl font-bold font-display uppercase tracking-wider pb-2 border-b border-slate-700/10">
                  Wishlist & Bookmarks ({favorites.length})
                </h3>

                {wishlistedCars.length > 0 ? (
                  <div className="space-y-4">
                    {wishlistedCars.map((car) => (
                      <div
                        key={car.id}
                        className={`p-4 rounded-3xl border flex items-center justify-between gap-4 ${
                          darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-center space-x-3.5">
                          <img
                            src={car.image}
                            alt={car.name}
                            className="w-16 h-12 rounded-xl object-cover"
                          />
                          <div>
                            <h4 className="font-semibold text-xs leading-snug">{car.name}</h4>
                            <span className="text-[10px] text-brand-orange font-bold uppercase tracking-wider font-display">
                              ${car.pricePerDay}/day rate
                            </span>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => navigate(`/cars/${car.id}`)}
                            className="bg-slate-350/15 dark:bg-slate-800 text-xs px-3 py-1.5 rounded-lg font-semibold hover:bg-brand-orange hover:text-white transition-all text-inherit"
                          >
                            Rent
                          </button>
                          <button
                            onClick={() => toggleFavorite(car.id)}
                            className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                            title="Remove Favorite"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  // EMPTY FAVORITES STATE
                  <div className={`p-10 rounded-3xl border text-center space-y-6 ${
                    darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
                  }`}>
                    <div className="w-16 h-16 bg-slate-500/10 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                      <Heart size={28} />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-bold text-xs uppercase">Your Wishlist is Empty</h4>
                      <p className="text-slate-450 text-xs max-w-xs mx-auto">
                        Incorporate favorites by clicking star controls on browsing catalog items.
                      </p>
                    </div>
                    <Link
                      to="/cars"
                      className="bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-semibold px-6 py-2.5 rounded-xl inline-block"
                    >
                      Browse Fleet Cars
                    </Link>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;
