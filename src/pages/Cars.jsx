import React, { useState, useEffect, useContext } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import carsData from '../data/cars.json';
import Breadcrumbs from '../components/Breadcrumbs';
import { Heart, Search, SlidersHorizontal, Star, Car, Compass, Grid, Sparkles, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cars = () => {
  const { darkMode, favorites, toggleFavorite } = useContext(AppContext);
  const location = useLocation();

  // Load state passed from Home page Search Form
  const homeState = location.state || {};

  // Filters State
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState(homeState.category || 'All');
  const [fuelType, setFuelType] = useState('All');
  const [transmission, setTransmission] = useState('All');
  const [seating, setSeating] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [maxPrice, setMaxPrice] = useState(300);
  const [sortBy, setSortBy] = useState('featured');

  // Simulated Loader (Skeleton state) for premium user feel
  const [isLoading, setIsLoading] = useState(false);

  // Show/Hide sidebar filter on mobile
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Trigger search update simulator on query change
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 450);
    return () => clearTimeout(timer);
  }, [searchTerm, category, fuelType, transmission, seating, availability, maxPrice, sortBy]);

  // Handle Home page redirect payloads
  useEffect(() => {
    if (homeState.category && homeState.category !== 'All') {
      setCategory(homeState.category);
    }
  }, [homeState]);

  // Main Filtering Logic
  const filteredCars = carsData.filter((car) => {
    // 1. Search Query (Name, brand, model)
    const matchesSearch =
      car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.includes(searchTerm);

    // 2. Category
    const matchesCategory = category === 'All' || car.category === category;

    // 3. Fuel Type
    const matchesFuel = fuelType === 'All' || car.fuelType === fuelType;

    // 4. Transmission
    const matchesTransmission = transmission === 'All' || car.transmission === transmission;

    // 5. Seating Capacity
    const matchesSeating = seating === 'All' || car.seatingCapacity === parseInt(seating);

    // 6. Availability Status
    const matchesAvailability =
      availability === 'All' ||
      (availability === 'Available' ? car.availability === true : car.availability === false);

    // 7. Max Price
    const matchesPrice = car.pricePerDay <= maxPrice;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesFuel &&
      matchesTransmission &&
      matchesSeating &&
      matchesAvailability &&
      matchesPrice
    );
  });

  // Sorting Logic
  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sortBy === 'price-asc') return a.pricePerDay - b.pricePerDay;
    if (sortBy === 'price-desc') return b.pricePerDay - a.pricePerDay;
    if (sortBy === 'rating-desc') return b.rating - a.rating;
    if (sortBy === 'newest') return parseInt(b.model) - parseInt(a.model);
    return 0; // Default Featured (raw list order)
  });

  // Reset Filters
  const resetFilters = () => {
    setSearchTerm('');
    setCategory('All');
    setFuelType('All');
    setTransmission('All');
    setSeating('All');
    setAvailability('All');
    setMaxPrice(300);
    setSortBy('featured');
    setShowMobileFilters(false);
  };

  const categories = ['All', 'SUV', 'Sedan', 'Hatchback', 'Luxury', 'Sports'];

  return (
    <div className={`pt-16 min-h-screen transition-colors duration-300 ${darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-slate-800'}`}>
      {/* Breadcrumbs navigation */}
      <Breadcrumbs paths={[{ name: 'Catalog', path: '/cars' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Dynamic Category Chips row */}
        <div className="flex overflow-x-auto gap-3 pb-6 scrollbar-none items-center">
          <span className={`text-xs font-bold uppercase tracking-wider mr-2 hidden md:inline ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Categories:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                category === cat
                  ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20'
                  : darkMode
                  ? 'bg-dark-surface border border-white/5 hover:border-brand-orange/45 hover:text-white text-slate-450'
                  : 'bg-white border border-slate-200 hover:border-brand-orange hover:text-slate-900 text-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Action Header: Search & Sort Bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center my-6">
          {/* Main search bar */}
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search size={18} />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by brand, name, or model..."
              className={`w-full pl-11 pr-4 py-3 rounded-2xl border text-sm focus:outline-none focus:border-brand-orange ${
                darkMode ? 'bg-dark-surface border-white/5 text-white' : 'bg-white border-slate-200 text-slate-950'
              }`}
            />
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
            {/* Filter Toggle Mobile Button */}
            <button
              onClick={() => setShowMobileFilters(true)}
              className={`md:hidden px-4 py-3 rounded-2xl text-xs font-semibold border flex items-center gap-2 ${
                darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
              }`}
            >
              <SlidersHorizontal size={14} className="text-brand-orange" /> Filters
            </button>

            {/* Sort selection */}
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider whitespace-nowrap">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`px-3 py-2.5 rounded-2xl border text-xs font-semibold focus:outline-none focus:border-brand-orange ${
                  darkMode ? 'bg-dark-surface border-white/5 text-white' : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                <option value="featured">Featured Status</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Customer Rated</option>
                <option value="newest">Newest Models First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Master Catalog Layout (Sidebar Filters + Cards Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* DESKTOP SIDEBAR FILTERS */}
          <div className={`hidden lg:block p-6 rounded-3xl border h-fit space-y-8 ${
            darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
          }`}>
            <div className="flex justify-between items-center pb-4 border-b border-slate-700/10">
              <h3 className="font-bold font-display uppercase text-sm tracking-wider flex items-center gap-2 text-glow">
                <SlidersHorizontal size={16} className="text-brand-orange" /> Filters
              </h3>
              <button
                onClick={resetFilters}
                className="text-[10px] uppercase font-bold tracking-widest text-brand-orange hover:text-brand-orange-hover"
              >
                Clear All
              </button>
            </div>

            {/* Price Filter slider */}
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-400 uppercase tracking-widest">Max Price / day</span>
                <span className="text-brand-orange">${maxPrice}</span>
              </div>
              <input
                type="range"
                min="40"
                max="300"
                step="5"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-350 dark:bg-slate-750 rounded-lg appearance-none cursor-pointer accent-brand-orange"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                <span>$40</span>
                <span>$300</span>
              </div>
            </div>

            {/* Fuel selection */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-450 block">Fuel Engine Type</span>
              <div className="space-y-2">
                {['All', 'Petrol', 'Diesel', 'Hybrid', 'Electric'].map((ft) => (
                  <label key={ft} className="flex items-center space-x-2 text-xs cursor-pointer">
                    <input
                      type="radio"
                      name="fuel"
                      checked={fuelType === ft}
                      onChange={() => setFuelType(ft)}
                      className="rounded border-slate-300 text-brand-orange focus:ring-brand-orange accent-brand-orange"
                    />
                    <span className={fuelType === ft ? 'font-bold' : ''}>{ft}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Transmission */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-455 block">Gearbox Transmission</span>
              <div className="space-y-2">
                {['All', 'Automatic', 'Manual'].map((tr) => (
                  <label key={tr} className="flex items-center space-x-2 text-xs cursor-pointer">
                    <input
                      type="radio"
                      name="transmission"
                      checked={transmission === tr}
                      onChange={() => setTransmission(tr)}
                      className="rounded border-slate-300 text-brand-orange focus:ring-brand-orange accent-brand-orange"
                    />
                    <span className={transmission === tr ? 'font-bold' : ''}>{tr}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Seating Capacity */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-455 block">Seating Capacity</span>
              <div className="space-y-2">
                {['All', '2', '4', '5', '7'].map((seat) => (
                  <label key={seat} className="flex items-center space-x-2 text-xs cursor-pointer">
                    <input
                      type="radio"
                      name="seating"
                      checked={seating === seat}
                      onChange={() => setSeating(seat)}
                      className="rounded border-slate-300 text-brand-orange focus:ring-brand-orange accent-brand-orange"
                    />
                    <span>{seat === 'All' ? 'All Seats' : `${seat} Passengers`}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-455 block">Booking Status</span>
              <div className="space-y-2">
                {['All', 'Available', 'Fully Booked'].map((av) => (
                  <label key={av} className="flex items-center space-x-2 text-xs cursor-pointer">
                    <input
                      type="radio"
                      name="availability"
                      checked={availability === av}
                      onChange={() => setAvailability(av)}
                      className="rounded border-slate-300 text-brand-orange focus:ring-brand-orange accent-brand-orange"
                    />
                    <span className={availability === av ? 'font-bold' : ''}>{av}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* CATALOG MAIN GRID */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {isLoading ? (
                // SKELETON DISPLAY (Luxury loader feel)
                <motion.div
                  key="loading-skeleton"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-[420px] rounded-3xl p-4 border animate-pulse flex flex-col justify-between ${
                        darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="h-44 bg-slate-400/20 rounded-2xl w-full"></div>
                      <div className="space-y-3 my-4">
                        <div className="h-5 bg-slate-400/20 rounded w-2/3"></div>
                        <div className="h-4 bg-slate-400/20 rounded w-1/2"></div>
                      </div>
                      <div className="h-8 bg-slate-400/20 rounded-xl w-full my-2"></div>
                      <div className="grid grid-cols-2 gap-2 mt-4">
                        <div className="h-10 bg-slate-400/20 rounded-xl"></div>
                        <div className="h-10 bg-slate-400/20 rounded-xl"></div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              ) : sortedCars.length > 0 ? (
                // DYNAMIC VEHICLE CARDS
                <motion.div
                  key="catalog-list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {sortedCars.map((car) => {
                    const isFavorited = favorites.includes(car.id);
                    return (
                      <motion.div
                        key={car.id}
                        whileHover={{ y: -6 }}
                        className={`rounded-3xl overflow-hidden border shadow-sm transition-all duration-300 relative ${
                          darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
                        }`}
                      >
                        {/* Wishlist favorite trigger */}
                        <button
                          type="button"
                          onClick={() => toggleFavorite(car.id)}
                          className={`absolute top-4 right-4 z-10 p-2 rounded-xl backdrop-blur-md transition-colors ${
                            isFavorited
                              ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30'
                              : 'bg-black/45 text-white hover:bg-black/60'
                          }`}
                        >
                          <Heart size={16} fill={isFavorited ? 'currentColor' : 'none'} />
                        </button>

                        {/* Top Photo */}
                        <div className="h-48 relative overflow-hidden group">
                          <img
                            src={car.image}
                            alt={car.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-4 left-4 bg-brand-orange text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                            {car.category}
                          </div>
                          
                          {/* Booking Availability Badge */}
                          <div className={`absolute bottom-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider ${
                            car.availability
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-red-500/20 text-red-400 border border-red-500/30'
                          }`}>
                            {car.availability ? 'Available' : 'fully booked'}
                          </div>
                        </div>

                        {/* Body Details */}
                        <div className="p-5 space-y-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-bold font-display text-base leading-tight">{car.name}</h3>
                              <p className={`text-[10px] uppercase font-bold tracking-widest ${darkMode ? 'text-slate-450' : 'text-slate-500'}`}>
                                {car.brand} • Mod.{car.model}
                              </p>
                            </div>
                            <div className="text-right">
                              <span className="text-xl font-extrabold text-brand-orange">${car.pricePerDay}</span>
                              <span className="text-[10px] text-slate-400">/day</span>
                            </div>
                          </div>

                          {/* Quick specs icons inline */}
                          <div className="grid grid-cols-3 gap-2 border-y py-3 border-slate-700/10 text-center text-[10px]">
                            <div>
                              <p className="text-slate-400 font-bold uppercase text-[8px] tracking-widest">Engine</p>
                              <p className="font-semibold truncate">{car.fuelType}</p>
                            </div>
                            <div>
                              <p className="text-slate-400 font-bold uppercase text-[8px] tracking-widest">Gearbox</p>
                              <p className="font-semibold truncate">{car.transmission}</p>
                            </div>
                            <div>
                              <p className="text-slate-400 font-bold uppercase text-[8px] tracking-widest">Capacity</p>
                              <p className="font-semibold">{car.seatingCapacity} seats</p>
                            </div>
                          </div>

                          {/* CTA Actions */}
                          <div className="grid grid-cols-2 gap-2 pt-2">
                            <Link
                              to={`/cars/${car.id}`}
                              className={`text-center py-2 border rounded-xl text-xs font-semibold transition-colors ${
                                darkMode ? 'border-white/10 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              Details
                            </Link>

                            <Link
                              to={car.availability ? `/booking?carId=${car.id}` : '#'}
                              onClick={(e) => {
                                if (!car.availability) {
                                  e.preventDefault();
                                  alert('This vehicle is currently fully booked. Please select another elite vehicle.');
                                }
                              }}
                              className={`text-center py-2 rounded-xl text-xs font-semibold transition-all ${
                                car.availability
                                  ? 'bg-brand-orange hover:bg-brand-orange-hover text-white'
                                  : 'bg-slate-700/30 text-slate-500 cursor-not-allowed border border-slate-700/20'
                              }`}
                            >
                              {car.availability ? 'Reserve' : 'Unavailable'}
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              ) : (
                // EMPTY STATE / NO SEARCH MATCHES
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-20 px-4 space-y-6"
                >
                  <div className="w-20 h-20 bg-brand-orange/10 text-brand-orange rounded-full flex items-center justify-center mx-auto">
                    <Compass size={36} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold font-display text-xl uppercase">No Vehicles Match Criteria</h3>
                    <p className="text-slate-450 text-sm max-w-sm mx-auto">
                      Adjust your price grids, reset transmissions, or edit your Search Query to locate available packages.
                    </p>
                  </div>
                  <button
                    onClick={resetFilters}
                    className="bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-semibold px-6 py-2.5 rounded-xl transition-colors"
                  >
                    Reset Filter Fields & Settings
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER FILTERS */}
      <AnimatePresence>
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilters(false)}
              className="fixed inset-0 bg-black"
            ></motion.div>

            {/* Sidebar drawer content */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 20 }}
              className={`relative flex flex-col w-full max-w-xs h-full p-6 overflow-y-auto ${
                darkMode ? 'bg-dark-surface text-white' : 'bg-white text-slate-800'
              }`}
            >
              <div className="flex justify-between items-center pb-4 border-b border-slate-700/10 mb-6">
                <h3 className="font-bold font-display text-sm tracking-wider uppercase flex items-center gap-2">
                  <Filter size={16} className="text-brand-orange" /> Filter Options
                </h3>
                <button onClick={() => setShowMobileFilters(false)}>
                  <X size={20} className="hover:text-brand-orange" />
                </button>
              </div>

              {/* Sidebar Content (Duplicate of desktop) */}
              <div className="space-y-6 flex-1 pr-1">
                {/* Max Price Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-400 uppercase tracking-widest">Max Price / day</span>
                    <span className="text-brand-orange">${maxPrice}</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="300"
                    step="5"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                    className="w-full h-1 bg-slate-350 dark:bg-slate-750 rounded-lg appearance-none cursor-pointer accent-brand-orange"
                  />
                </div>

                {/* Fuel */}
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-455 block">Fuel Type</span>
                  <div className="grid grid-cols-2 gap-2">
                    {['All', 'Petrol', 'Diesel', 'Hybrid', 'Electric'].map((ft) => (
                      <button
                        key={ft}
                        onClick={() => setFuelType(ft)}
                        className={`py-2 rounded-xl text-xs font-medium border text-center whitespace-nowrap ${
                          fuelType === ft
                            ? 'bg-brand-orange text-white border-brand-orange'
                            : darkMode
                            ? 'border-white/10 bg-slate-900 text-slate-300'
                            : 'border-slate-200 bg-slate-50'
                        }`}
                      >
                        {ft}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Transmission */}
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-455 block">Transmission</span>
                  <div className="flex gap-2">
                    {['All', 'Automatic', 'Manual'].map((tr) => (
                      <button
                        key={tr}
                        onClick={() => setTransmission(tr)}
                        className={`flex-1 py-2 rounded-xl text-xs font-medium border text-center ${
                          transmission === tr
                            ? 'bg-brand-orange text-white border-brand-orange'
                            : darkMode
                            ? 'border-white/10 bg-slate-900 text-slate-300'
                            : 'border-slate-200 bg-slate-50'
                        }`}
                      >
                        {tr}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Seating */}
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-455 block">Seating Capacity</span>
                  <div className="grid grid-cols-3 gap-2">
                    {['All', '2', '4', '5', '7'].map((seat) => (
                      <button
                        key={seat}
                        onClick={() => setSeating(seat)}
                        className={`py-2 rounded-xl text-xs font-medium border text-center ${
                          seating === seat
                            ? 'bg-brand-orange text-white border-brand-orange'
                            : darkMode
                            ? 'border-white/10 bg-slate-900 text-slate-300'
                            : 'border-slate-200 bg-slate-50'
                        }`}
                      >
                        {seat === 'All' ? 'All' : `${seat} seats`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-455 block">Availability</span>
                  <div className="flex gap-2">
                    {['All', 'Available', 'Fully Booked'].map((av) => (
                      <button
                        key={av}
                        onClick={() => setAvailability(av)}
                        className={`flex-1 py-1.5 rounded-xl text-[10px] font-medium border text-center ${
                          availability === av
                            ? 'bg-brand-orange text-white border-brand-orange'
                            : darkMode
                            ? 'border-white/10 bg-slate-900 text-slate-300'
                            : 'border-slate-200 bg-slate-50'
                        }`}
                      >
                        {av}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-700/10 grid grid-cols-2 gap-3">
                <button
                  onClick={resetFilters}
                  className="py-2.5 rounded-xl border border-dashed text-xs font-semibold text-center text-slate-400"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="bg-brand-orange hover:bg-brand-orange-hover text-white py-2.5 rounded-xl text-xs font-semibold text-center"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Cars;
