import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import carsData from '../data/cars.json';
import Breadcrumbs from '../components/Breadcrumbs';
import { Star, Shield, Car, Heart, BatteryCharging, CheckSquare, Award, Users, AlertCircle, ArrowLeft, Fuel, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { darkMode, favorites, toggleFavorite } = useContext(AppContext);

  // Find targeted vehicle
  const car = carsData.find((item) => item.id === parseInt(id));

  // If car is not found (invalid URL/param), redirect to 404
  useEffect(() => {
    if (!car) {
      navigate('/404', { replace: true });
    }
  }, [car, navigate]);

  if (!car) return null;

  const isFavorited = favorites.includes(car.id);

  // Gallery slider state using index images as secondary angles
  const galleryImages = [
    car.image,
    // Mocking alternative angles by passing styling variants of unsplash or same photo
    'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=800',
  ];
  
  const [activeImage, setActiveImage] = useState(galleryImages[0]);

  // Standard included features checklist
  const standardFeatures = [
    'Integrated GPS Navigation System',
    'Apple CarPlay & Android Auto',
    'Bluetooth Wireless Synchronization',
    'Advanced Collision Mitigation Radars',
    'Rear backup parking cameras',
    'Multi-USB charging modules',
    'Smart keyless entry & push start',
    'Premium acoustic sound engineering'
  ];

  return (
    <div className={`pt-16 min-h-screen transition-colors duration-300 ${darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-slate-800'}`}>
      {/* Breadcrumb row */}
      <Breadcrumbs
        paths={[
          { name: 'Catalog', path: '/cars' },
          { name: car.name, path: `/cars/${car.id}` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Back navigation */}
        <Link
          to="/cars"
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-brand-orange hover:text-brand-orange-hover mb-6"
        >
          <ArrowLeft size={16} /> <span>Back to Catalog</span>
        </Link>

        {/* Outer Split (Gallery Left, Stats & Booking Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: Gallery & Details */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Big Active Image Display */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-video border dark:border-white/5">
              <img
                src={activeImage}
                alt={`${car.name} primary angle`}
                className="w-full h-full object-cover transition-all duration-300"
              />
              
              {/* Star rating button overlay */}
              <div className="absolute top-6 left-6 glass-dark px-4 py-2 rounded-2xl flex items-center space-x-1.5 text-white font-bold text-sm">
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <span>{car.rating.toFixed(2)} rating</span>
              </div>

              {/* Heart toggle on header */}
              <button
                type="button"
                onClick={() => toggleFavorite(car.id)}
                className={`absolute top-6 right-6 p-3 rounded-2xl backdrop-blur-md transition-all ${
                  isFavorited
                    ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30'
                    : 'bg-black/60 text-white hover:bg-black/80'
                }`}
              >
                <Heart size={20} fill={isFavorited ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Gallery thumbnails slider picker */}
            <div className="grid grid-cols-4 gap-4">
              {galleryImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`rounded-2xl overflow-hidden aspect-video border-2 transition-all relative ${
                    activeImage === img
                      ? 'border-brand-orange scale-95 shadow-md shadow-brand-orange/10'
                      : 'border-transparent opacity-65 hover:opacity-100 hover:scale-95'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail preview ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle placeholder icon for index angles */}
                  {i > 0 && (
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                      Angle #{i + 1}
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Marketing & Description Block */}
            <div className={`p-6 sm:p-8 rounded-3xl border space-y-4 ${
              darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
            }`}>
              <h2 className="text-2xl font-bold uppercase font-display">Vehicle Overview</h2>
              <div className="w-12 h-1 bg-brand-orange rounded-full"></div>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {car.description}
              </p>
            </div>

            {/* Custom Technical Specifications Grid */}
            <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
              darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
            }`}>
              <h2 className="text-2xl font-bold uppercase font-display">Technical details</h2>
              <div className="w-12 h-1 bg-brand-orange rounded-full"></div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { name: 'Engine Type', value: car.specifications.engine, Icon: Car },
                  { name: 'Total Horsepower', value: car.specifications.power, Icon: Activity },
                  { name: 'Efficiency Range', value: car.specifications.mileage, Icon: Fuel },
                  { name: 'Laggage volume', value: car.specifications.luggage, Icon: Users },
                ].map((spec, i) => (
                  <div key={i} className={`p-4 rounded-2xl border text-center space-y-2 ${
                    darkMode ? 'bg-slate-900 border-white/5' : 'bg-slate-50 border-slate-100'
                  }`}>
                    <div className="w-8 h-8 rounded-xl bg-brand-orange/10 mr-auto ml-auto flex items-center justify-center text-brand-orange">
                      <spec.Icon size={16} />
                    </div>
                    <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider block">
                      {spec.name}
                    </span>
                    <span className="font-bold text-xs sm:text-sm font-display block truncate">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Standard Amenities list */}
            <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
              darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
            }`}>
              <h2 className="text-2xl font-bold uppercase font-display">Included Premium Amenities</h2>
              <div className="w-12 h-1 bg-brand-orange rounded-full"></div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {standardFeatures.map((feat, i) => (
                  <div key={i} className="flex items-center space-x-3 text-sm">
                    <CheckSquare size={16} className="text-brand-orange flex-shrink-0" />
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-650'}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Price Widget & Reservation CTA */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Direct Reservation checkout details component */}
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg space-y-8 sticky top-24 ${
              darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
            }`}>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">Daily Rate package</span>
                <div className="flex items-baseline space-x-1.5">
                  <span className="text-4xl font-extrabold text-brand-orange block font-display">${car.pricePerDay}</span>
                  <span className="text-xs text-slate-400 font-medium">/ per rental day</span>
                </div>
              </div>

              {/* Quick Status indicators card */}
              <div className="space-y-4 pt-4 border-t border-slate-700/10">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Booking Status:</span>
                  <span className={`font-bold px-2 py-0.5 rounded-md uppercase text-[9px] ${
                    car.availability
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-red-500/15 text-red-500'
                  }`}>
                    {car.availability ? 'Available Now' : 'Fully Booked'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Depot Pick-up:</span>
                  <span className="font-semibold">BHA / LAX locations</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Class categorization:</span>
                  <span className="font-semibold text-brand-orange">{car.category}</span>
                </div>
              </div>

              {/* Direct Booking Link trigger */}
              <div>
                {car.availability ? (
                  <Link
                    to={`/booking?carId=${car.id}`}
                    className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white text-center py-4 rounded-2xl block font-semibold text-sm shadow-md hover:shadow-[0_4px_16px_rgba(255,77,28,0.25)] transition-all"
                  >
                    Proceed with Reservation
                  </Link>
                ) : (
                  <div className="space-y-3">
                    <button
                      disabled
                      className="w-full bg-slate-750/30 text-slate-500 text-center py-4 rounded-2xl block font-semibold text-sm border border-slate-800/10 cursor-not-allowed"
                    >
                      Fleet Unavailable
                    </button>
                    <div className="flex items-center space-x-2 text-red-400 text-xs bg-red-500/10 p-3.5 rounded-xl border border-red-500/15">
                      <AlertCircle size={16} className="flex-shrink-0" />
                      <span>This vehicle is currently allocated. Please check back later.</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Guarantees listings */}
              <div className="space-y-4 pt-6 border-t border-slate-700/10 text-xs">
                <div className="flex items-start space-x-2.5">
                  <Shield size={16} className="text-brand-orange flex-shrink-0" />
                  <div>
                    <h5 className="font-semibold">Full Rental Insurance</h5>
                    <p className="text-[10px] text-slate-400">Collision damage waiver covered under standard packages.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2.5">
                  <Award size={16} className="text-brand-orange flex-shrink-0" />
                  <div>
                    <h5 className="font-semibold">Roadside Assistance 24/7</h5>
                    <p className="text-[10px] text-slate-400">Comprehensive mechanical breakdown support nationwide.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default CarDetails;
