import React, { useContext } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { CheckCircle, Calendar, MapPin, User, FileText, ArrowRight, Home, CreditCard } from 'lucide-react';

const BookingSuccess = () => {
  const { darkMode } = useContext(AppContext);
  const location = useLocation();
  const navigate = useNavigate();

  // Get reservation state object passed from checkout
  const booking = location.state?.booking;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={`pt-16 min-h-screen transition-colors duration-300 flex items-center justify-center ${
      darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-slate-800'
    }`}>
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {booking ? (
          <div className="space-y-8 animate-fadeIn">
            {/* success card header */}
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20 shadow-md">
                <CheckCircle size={45} className="animate-bounce" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold uppercase font-display tracking-tight text-glow">
                Reservation Confirmed
              </h1>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                Thank you! Your luxury vehicle allocation has been registered. A printable details copy is displayed below.
              </p>
            </div>

            {/* Print Invoice Area */}
            <div className={`rounded-3xl border shadow-xl overflow-hidden print:border-none print:shadow-none ${
              darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
            }`}>
              {/* Receipt Header Banner */}
              <div className="bg-brand-orange text-white p-6 justify-between flex items-center flex-wrap gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-80 block">Confirmation Code</span>
                  <span className="text-xl sm:text-2xl font-extrabold font-display block uppercase">{booking.id}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-80 block">Date Scheduled</span>
                  <span className="text-sm font-semibold block">{booking.dateBooked}</span>
                </div>
              </div>

              {/* Receipt Body */}
              <div className="p-6 sm:p-8 space-y-8">
                {/* Car details */}
                <div className="flex items-center space-x-4 pb-6 border-b border-slate-700/10">
                  <img
                    src={booking.carImage}
                    alt={booking.carName}
                    className="w-24 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-lg font-display">{booking.carName}</h3>
                    <p className="text-xs text-brand-orange uppercase font-bold">{booking.carBrand} Fleet</p>
                  </div>
                </div>

                {/* Logistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-700/10">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-450 flex items-center gap-1">
                      <MapPin size={12} className="text-brand-orange" /> Pick-Up details
                    </span>
                    <p className="font-semibold text-xs sm:text-sm">{booking.pickupLocation}</p>
                    <p className="text-slate-400 text-xs flex items-center gap-1">
                      <Calendar size={12} /> {booking.pickupDate}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-450 flex items-center gap-1">
                      <MapPin size={12} className="text-brand-orange" /> Drop-Off details
                    </span>
                    <p className="font-semibold text-xs sm:text-sm">{booking.dropLocation}</p>
                    <p className="text-slate-400 text-xs flex items-center gap-1">
                      <Calendar size={12} /> {booking.dropDate}
                    </p>
                  </div>
                </div>

                {/* Personal specs info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-700/10">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-455 flex items-center gap-1">
                      <User size={12} className="text-brand-orange" /> Primary Driver
                    </span>
                    <p className="font-bold text-xs sm:text-sm">{booking.fullName}</p>
                    <p className="text-slate-400 text-xs">{booking.email} • {booking.phone}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-455 flex items-center gap-1">
                      <FileText size={12} className="text-brand-orange" /> Rental Addons
                    </span>
                    <p className="font-semibold text-xs sm:text-sm">
                      {booking.driverRequired ? 'Professional Chauffeur included' : 'Self-Drive option'}
                    </p>
                    <p className="text-slate-400 text-xs">Total Duration: {booking.rentalDays} days</p>
                  </div>
                </div>

                {/* Taxes & Cost Table */}
                <div className="space-y-3 pt-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Base rental:</span>
                    <span className="font-semibold">${booking.baseCost}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">Chauffeur service:</span>
                    <span className="font-semibold">${booking.driverCost}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">Taxes (10% standard):</span>
                    <span className="font-semibold">${booking.taxCost}</span>
                  </div>

                  <div className="flex justify-between text-sm sm:text-base pt-4 border-t border-dashed border-slate-700/10">
                    <span className="font-bold font-display uppercase tracking-wider flex items-center gap-1.5">
                      <CreditCard size={16} className="text-brand-orange" /> Total charges paid
                    </span>
                    <span className="text-xl sm:text-2xl font-extrabold text-brand-orange font-display">
                      ${booking.totalCost}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-4 justify-center print:hidden">
              <button
                onClick={handlePrint}
                className={`px-6 py-3.5 border rounded-2xl text-xs font-semibold hover:bg-slate-800 transition-colors ${
                  darkMode ? 'border-white/10 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'
                }`}
              >
                Print Receipt Invoice
              </button>
              
              <Link
                to="/cars"
                className="bg-white/10 text-white border border-white/20 px-6 py-3.5 rounded-2xl text-xs font-semibold hover:bg-white/20 transition-colors"
              >
                Book Another Car
              </Link>
              
              <Link
                to="/"
                className="bg-brand-orange hover:bg-brand-orange-hover text-white px-6 py-3.5 rounded-2xl text-xs font-semibold hover:shadow-[0_4px_12px_rgba(255,77,28,0.25)] transition-all flex items-center gap-2"
              >
                <Home size={15} /> Return Home
              </Link>
            </div>

          </div>
        ) : (
          // IFACCIDENTALLY VISITING WITHOUT REDIRECT DATA
          <div className="text-center py-20 space-y-6">
            <div className="text-red-500 text-6xl">⚠️</div>
            <h2 className="text-2xl font-bold uppercase font-display">No Reservation Session Found</h2>
            <p className="text-slate-400 text-sm max-w-sm mx-auto">
              You must complete the vehicle reservation checkout form to view booking invoice summaries.
            </p>
            <button
              onClick={() => navigate('/cars')}
              className="bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-semibold px-6 py-3 rounded-2xl transition-colors"
            >
              Browse Available Cars
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingSuccess;
