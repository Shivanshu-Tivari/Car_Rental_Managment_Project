import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import carsData from '../data/cars.json';
import Breadcrumbs from '../components/Breadcrumbs';
import { FileText, Calendar, User, Phone, Mail, MapPin, Calculator, CalendarCheck2, ShieldCheck, HelpCircle } from 'lucide-react';

const Booking = () => {
  const { darkMode, addBooking, user } = useContext(AppContext);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Get car id if passed in URL query
  const queryCarId = searchParams.get('carId');

  // Input states
  const [selectedCarId, setSelectedCarId] = useState(queryCarId ? parseInt(queryCarId) : carsData[0]?.id || 1);
  const [fullName, setFullName] = useState(user ? user.name : '');
  const [email, setEmail] = useState(user ? user.email : '');
  const [phone, setPhone] = useState(user ? user.phone : '');
  const [address, setAddress] = useState('');
  
  const [pickupDate, setPickupDate] = useState('');
  const [dropDate, setDropDate] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');
  const [driverRequired, setDriverRequired] = useState(false);
  const [notes, setNotes] = useState('');

  // Validation message storage
  const [errors, setErrors] = useState({});

  // Locate current active vehicle
  const currentCar = carsData.find((car) => car.id === selectedCarId);

  // Sync user info if logged in late
  useEffect(() => {
    if (user) {
      setFullName((prev) => prev || user.name);
      setEmail((prev) => prev || user.email);
      setPhone((prev) => prev || user.phone);
    }
  }, [user]);

  // Compute travel duration based on dates
  const calculateDays = () => {
    if (!pickupDate || !dropDate) return 0;
    const start = new Date(pickupDate);
    const end = new Date(dropDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 1; // Default minimum 1 day
  };

  const rentalDays = calculateDays();
  const pricePerDay = currentCar ? currentCar.pricePerDay : 0;
  const taxiRate = 0.1; // 10% Government taxes

  // Cost breakdowns
  const baseCost = rentalDays * pricePerDay;
  const driverCost = driverRequired ? rentalDays * 30 : 0; // $30 per day driver fee
  const taxCost = Math.round((baseCost + driverCost) * taxiRate);
  const totalCost = baseCost + driverCost + taxCost;

  // Input validation checks
  const validateForm = () => {
    let tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9\s-]{7,15}$/;

    if (!fullName.trim()) tempErrors.fullName = 'Full Name is required';
    
    if (!email.trim()) {
      tempErrors.email = 'Email Address is required';
    } else if (!emailRegex.test(email)) {
      tempErrors.email = 'Please provide a valid email format';
    }

    if (!phone.trim()) {
      tempErrors.phone = 'Phone Number is required';
    } else if (!phoneRegex.test(phone)) {
      tempErrors.phone = 'Provide valid phone digits (minimum 7 digits)';
    }

    if (!address.trim()) tempErrors.address = 'Billing Address is required';
    if (!pickupLocation) tempErrors.pickupLocation = 'Pick-up depot must be decided';
    if (!dropLocation) tempErrors.dropLocation = 'Drop-off depot must be decided';
    
    if (!pickupDate) {
      tempErrors.pickupDate = 'Pickup date required';
    } else {
      const todayString = new Date().toISOString().split('T')[0];
      if (pickupDate < todayString) {
        tempErrors.pickupDate = 'Pickup date cannot be in the past';
      }
    }

    if (!dropDate) {
      tempErrors.dropDate = 'Drop off date required';
    } else if (pickupDate && dropDate <= pickupDate) {
      tempErrors.dropDate = 'Return date must follow pickup date';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (validateForm() && currentCar) {
      const bookingData = {
        carId: currentCar.id,
        carName: currentCar.name,
        carBrand: currentCar.brand,
        carImage: currentCar.image,
        fullName,
        email,
        phone,
        address,
        pickupDate,
        dropDate,
        pickupLocation,
        dropLocation,
        driverRequired,
        rentalDays,
        driverCost,
        baseCost,
        taxCost,
        totalCost,
        notes,
      };

      const result = addBooking(bookingData);
      // Route transition carrying receipt invoice parameters
      navigate('/booking-success', { state: { booking: result } });
    }
  };

  return (
    <div className={`pt-16 min-h-screen transition-colors duration-300 ${darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-slate-800'}`}>
      <Breadcrumbs paths={[{ name: 'Reservation Portal', path: '/booking' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-3xl font-extrabold uppercase font-display mb-8">Secure Booking Checkout</h2>

        {/* Form Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: Complete Checkout Fields Form */}
          <div className="lg:col-span-8">
            <form onSubmit={handleBookingSubmit} className="space-y-6">
              
              {/* Box 1: Select Fleet */}
              <div className={`p-6 sm:p-8 rounded-3xl border ${
                darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-205'
              }`}>
                <h3 className="font-bold text-sm tracking-widest uppercase text-brand-orange mb-6 flex items-center gap-2">
                  <CalendarCheck2 size={16} /> 1. Selected Vehicle
                </h3>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold text-slate-400">Choose Fleet Model</label>
                  <select
                    value={selectedCarId}
                    onChange={(e) => setSelectedCarId(parseInt(e.target.value))}
                    className={`w-full px-4 py-3.5 rounded-xl border focus:outline-none focus:border-brand-orange ${
                      darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-250 text-slate-900'
                    }`}
                  >
                    {carsData.map((c) => (
                      <option key={c.id} value={c.id} disabled={!c.availability}>
                        {c.name} ({c.category}) — ${c.pricePerDay}/day {!c.availability && '[FULLY BOOKED]'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Box 2: Driver Info */}
              <div className={`p-6 sm:p-8 rounded-3xl border ${
                darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-205'
              }`}>
                <h3 className="font-bold text-sm tracking-widest uppercase text-brand-orange mb-6 flex items-center gap-2">
                  <User size={16} /> 2. Personal Information
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-slate-400">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Johnathan Doe"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                        darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                      }`}
                    />
                    {errors.fullName && <p className="text-red-500 text-xs font-semibold">{errors.fullName}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-slate-400">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                        darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                      }`}
                    />
                    {errors.email && <p className="text-red-500 text-xs font-semibold">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-slate-400">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 012-3456"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                        darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                      }`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs font-semibold">{errors.phone}</p>}
                  </div>

                  {/* Address */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-slate-400">Billing / Home Address</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street, City, Zipcode country"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                        darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                      }`}
                    />
                    {errors.address && <p className="text-red-500 text-xs font-semibold">{errors.address}</p>}
                  </div>
                </div>
              </div>

              {/* Box 3: Logistics */}
              <div className={`p-6 sm:p-8 rounded-3xl border ${
                darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-205'
              }`}>
                <h3 className="font-bold text-sm tracking-widest uppercase text-brand-orange mb-6 flex items-center gap-2">
                  <MapPin size={16} /> 3. logistics & Dates
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Location selection */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-slate-400">Pick-up Depot Station</label>
                    <select
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                        darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
                      }`}
                    >
                      <option value="">Choose Pickup Location...</option>
                      <option value="Beverly Hills Airport (BHA)">Beverly Hills Airport (BHA)</option>
                      <option value="Los Angeles Intl (LAX)">Los Angeles Intl (LAX)</option>
                      <option value="San Francisco Intl (SFO)">San Francisco Intl (SFO)</option>
                      <option value="Las Vegas Strip Gate (LAS)">Las Vegas Strip Gate (LAS)</option>
                    </select>
                    {errors.pickupLocation && <p className="text-red-500 text-xs font-semibold">{errors.pickupLocation}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-slate-400">Return Depot Station</label>
                    <select
                      value={dropLocation}
                      onChange={(e) => setDropLocation(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                        darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-250'
                      }`}
                    >
                      <option value="">Select Return Location...</option>
                      <option value="Beverly Hills Airport (BHA)">Beverly Hills Airport (BHA)</option>
                      <option value="Los Angeles Intl (LAX)">Los Angeles Intl (LAX)</option>
                      <option value="San Francisco Intl (SFO)">San Francisco Intl (SFO)</option>
                      <option value="Las Vegas Strip Gate (LAS)">Las Vegas Strip Gate (LAS)</option>
                    </select>
                    {errors.dropLocation && <p className="text-red-500 text-xs font-semibold">{errors.dropLocation}</p>}
                  </div>

                  {/* Dates input */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-slate-400">Pickup Date</label>
                    <input
                      type="date"
                      value={pickupDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange font-sans ${
                        darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
                      }`}
                    />
                    {errors.pickupDate && <p className="text-red-500 text-xs font-semibold">{errors.pickupDate}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-slate-400">Return Date</label>
                    <input
                      type="date"
                      value={dropDate}
                      min={pickupDate || new Date().toISOString().split('T')[0]}
                      onChange={(e) => setDropDate(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange font-sans ${
                        darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
                      }`}
                    />
                    {errors.dropDate && <p className="text-red-500 text-xs font-semibold">{errors.dropDate}</p>}
                  </div>
                </div>

                {/* Driver service check */}
                <div className="mt-6 p-4 rounded-2xl bg-brand-orange/5 border border-brand-orange/15 flex items-center space-x-4">
                  <input
                    type="checkbox"
                    id="driver"
                    checked={driverRequired}
                    onChange={(e) => setDriverRequired(e.target.checked)}
                    className="w-5 h-5 rounded text-brand-orange focus:ring-brand-orange accent-brand-orange cursor-pointer"
                  />
                  <div>
                    <label htmlFor="driver" className="font-bold text-sm tracking-tight cursor-pointer">
                      Premium Chauffeur Required (+$30/day)
                    </label>
                    <p className="text-xs text-slate-400">Our commercial drivers ensure rapid airport navigation and route security operations.</p>
                  </div>
                </div>
              </div>

              {/* Box 4: Additional Notes */}
              <div className={`p-6 sm:p-8 rounded-3xl border ${
                darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-205'
              }`}>
                <h3 className="font-bold text-sm tracking-widest uppercase text-brand-orange mb-6 flex items-center gap-2">
                  <FileText size={16} /> 4. Rental Specifications Notes
                </h3>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold text-slate-400">Special requests / Comments</label>
                  <textarea
                    rows="3"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Enter booster seats, late arrival notifications, flight numbers, etc."
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                      darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
                    }`}
                  ></textarea>
                </div>
              </div>

            </form>
          </div>

          {/* RIGHT: Real-time Pricing calculations sticker */}
          <div className="lg:col-span-4">
            <div className={`p-6 sm:p-8 rounded-3xl border sticky top-24 space-y-6 ${
              darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
            }`}>
              <h3 className="font-bold font-display uppercase text-sm tracking-wider flex items-center gap-2 pb-3 border-b border-slate-700/10 text-glow">
                <Calculator size={18} className="text-brand-orange" /> Invoice Estimate
              </h3>

              {/* Core car overview details */}
              {currentCar ? (
                <div className="flex items-center space-x-3.5 pb-4 border-b border-slate-700/10">
                  <img
                    src={currentCar.image}
                    alt={currentCar.name}
                    className="w-16 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-xs leading-snug">{currentCar.name}</h4>
                    <p className="text-[10px] text-brand-orange font-bold uppercase tracking-wider">
                      ${currentCar.pricePerDay}/day rate
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-red-500">Please choose a vehicle model first.</p>
              )}

              {/* Details pricing table */}
              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Rental duration:</span>
                  <span className="font-bold text-brand-orange">{rentalDays} rental Days</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400">Base Rental Charge:</span>
                  <span className="font-semibold">${baseCost}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400">Chauffeur services:</span>
                  <span className="font-semibold">${driverCost}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400">Taxes (10% state rate):</span>
                  <span className="font-semibold">${taxCost}</span>
                </div>

                <hr className="border-slate-800/10" />

                <div className="flex justify-between text-sm pt-2">
                  <span className="text-white font-bold text-inherit">Grand Total Cost:</span>
                  <span className="text-xl font-extrabold text-brand-orange font-display">${totalCost}</span>
                </div>
              </div>

              {/* Submit Checkout button */}
              <button
                type="button"
                onClick={handleBookingSubmit}
                className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white text-center py-4 rounded-2xl block font-semibold text-sm shadow-md hover:shadow-[0_4px_16px_rgba(255,77,28,0.25)] transition-all"
              >
                Confirm Booking Receipt
              </button>

              {/* Safe Checkout assurances */}
              <div className="p-3.5 rounded-xl bg-slate-500/5 text-[10px] space-y-1.5 border border-slate-700/10">
                <p className="flex items-center space-x-1 font-semibold">
                  <ShieldCheck size={14} className="text-emerald-400" />
                  <span>Secure 256-bit Booking encryption</span>
                </p>
                <p className="text-slate-400">Your reservations are pre-validated against active depot availability charts safely.</p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Booking;
