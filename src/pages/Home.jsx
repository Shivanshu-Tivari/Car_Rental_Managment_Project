import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import carsData from '../data/cars.json';
import { Search, MapPin, Calendar, CheckCircle2, ChevronDown, Award, Shield, DollarSign, ThumbsUp, Star, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
  const { darkMode } = useContext(AppContext);
  const navigate = useNavigate();

  // Hero Search inputs
  const [category, setCategory] = useState('All');
  const [pickupDate, setPickupDate] = useState('');
  const [dropDate, setDropDate] = useState('');
  const [location, setLocation] = useState('');

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(null);

  // Submit Search -> Navigate to Cars page with state
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('/cars', {
      state: {
        category,
        pickupDate,
        dropDate,
        location,
      },
    });
  };

  // Top 3 Rated featured cars
  const featuredCars = carsData
    .filter((car) => car.rating >= 4.90)
    .slice(0, 3);

  const stats = [
    { number: '15+', label: 'Elite Brands Available' },
    { number: '250+', label: 'Stellar Vehicles' },
    { number: '18k+', label: 'Satisfied Deliveries' },
    { number: '0.00', label: 'Hidden Fuel/Insurance Fees', isZero: true },
  ];

  const testimonials = [
    {
      name: 'Maximilian Sterling',
      role: 'Private Equity Director',
      rating: 5,
      comment: 'The Tesla Model S Plaid arrived in immaculate condition. No line queues at the airport, keys handed directly. Outstanding five-star executive service.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    },
    {
      name: 'Victoria Vance',
      role: 'Creative Consultant',
      rating: 5,
      comment: 'Rented the Shelby GT500 for a coastal travel campaign. Pristine interior detailing and roaring performance. The digital booking dashboard was seamless.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    },
    {
      name: 'Kofi Mensah',
      role: 'Tech Lead',
      rating: 5,
      comment: 'VeloRent has solved my business travel challenges. Prompt roadside coordination, transparent local charging options, and direct digital invoicing.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    },
  ];

  const faqs = [
    {
      question: 'What documents are required to initiate a vehicle rental?',
      answer: 'You will need a valid government-issued driver\'s license (verified minimum age of 21), a major credit card in the primary driver\'s name, and active collision coverage or international travel passport verification.',
    },
    {
      question: 'Are there supplement fees for cross-state road trip routes?',
      answer: 'No, all VeloRent rentals include unlimited mileage calculations by default. You are free to cross state lines; however, the vehicle must be returned to one of our approved urban depot stations.',
    },
    {
      question: 'How do you handle electricity charging or fuel tank levels?',
      answer: 'Electric vehicles come with an active 80%+ battery charge and include pre-registered Supercharger network access. For combustion/hybrid vehicles, we ask that you return the tank matching the pick-up level.',
    },
    {
      question: 'What is your security deposit and cancellation policy?',
      answer: 'We place a temporary holding deposit on your credit card which is immediately released upon return inspections. Cancellations made 24-hours prior to pick-up time receive a full 100% refund.',
    },
  ];

  return (
    <div className={`pt-16 min-h-screen transition-colors duration-300 ${darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-slate-800'}`}>
      
      {/* Hero Section */}
      <section className="relative h-[85vh] lg:h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1920"
            alt="Tesla Roadster cockpit view"
            className="w-full h-full object-cover filter brightness-[0.35]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest bg-brand-orange/20 text-brand-orange uppercase">
              Elite Fleet Mobility
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white font-display uppercase leading-none">
              Drive The <span className="text-brand-orange text-glow">Extraordinary</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-slate-200 font-light">
              Ditch the generic rental counters. Experience bespoke luxury scheduling, precision track performance, and clean electric engineering.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#search-anchor"
                className="bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-[0_4px_20px_rgba(255,77,28,0.4)] transition-all flex items-center"
              >
                Secure Rental Now <ArrowRight className="ml-2" size={18} />
              </a>
              <Link
                to="/cars"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-semibold transition-all"
              >
                Inspect Catalog
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Search Box Wrapper */}
      <section id="search-anchor" className="relative z-20 max-w-5xl mx-auto px-4 -mt-20">
        <form
          onSubmit={handleSearchSubmit}
          className={`p-6 sm:p-8 rounded-3xl shadow-2xl ${
            darkMode ? 'glass-dark border-white/10' : 'glass-light border-slate-200'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Location selector */}
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold tracking-wider text-slate-400 flex items-center">
                <MapPin size={14} className="text-brand-orange mr-1" /> Pick-Up Depot
              </label>
              <select
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={`w-full px-3 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                  darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                }`}
              >
                <option value="">Select Depot...</option>
                <option value="Beverly Hills Airport (BHA)">Beverly Hills Airport (BHA)</option>
                <option value="Los Angeles Intl (LAX)">Los Angeles Intl (LAX)</option>
                <option value="San Francisco Intl (SFO)">San Francisco Intl (SFO)</option>
                <option value="Las Vegas Strip Gate (LAS)">Las Vegas Strip Gate (LAS)</option>
              </select>
            </div>

            {/* Category selection */}
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold tracking-wider text-slate-400 flex items-center">
                <Search size={14} className="text-brand-orange mr-1" /> Category Type
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`w-full px-3 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                  darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                }`}
              >
                <option value="All">All Categories</option>
                <option value="Sports">Sports cars</option>
                <option value="Luxury">Luxury coaches</option>
                <option value="SUV">Off-Road / SUVs</option>
                <option value="Sedan">Sedans</option>
                <option value="Hatchback">Hatchbacks</option>
              </select>
            </div>

            {/* Dates */}
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold tracking-wider text-slate-400 flex items-center">
                <Calendar size={14} className="text-brand-orange mr-1" /> Pickup Date
              </label>
              <input
                type="date"
                required
                value={pickupDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setPickupDate(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                  darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900 font-sans'
                }`}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold tracking-wider text-slate-400 flex items-center">
                <Calendar size={14} className="text-brand-orange mr-1" /> Return Date
              </label>
              <input
                type="date"
                required
                value={dropDate}
                min={pickupDate || new Date().toISOString().split('T')[0]}
                onChange={(e) => setDropDate(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                  darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900 font-sans'
                }`}
              />
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="submit"
              className="bg-brand-orange hover:bg-brand-orange-hover text-white text-base font-semibold px-8 py-3.5 rounded-2xl w-full sm:w-auto shadow-md hover:shadow-[0_4px_16px_rgba(255,77,28,0.3)] transition-all flex items-center justify-center"
            >
              <Search className="mr-2" size={18} /> Search Available Fleets
            </button>
          </div>
        </form>
      </section>

      {/* Featured Cars Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-orange">
            Curated Showcases
          </span>
          <h2 className="text-3xl md:text-5xl font-bold uppercase font-display">
            Featured Masterpieces
          </h2>
          <div className="w-16 h-1 bg-brand-orange mx-auto rounded-full"></div>
          <p className="max-w-xl mx-auto text-slate-400 text-sm font-light">
            A small preview of our highest-rated customer favorites, loaded with options and full manufacturer warranties.
          </p>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredCars.map((car) => (
            <motion.div
              key={car.id}
              whileHover={{ y: -8 }}
              className={`rounded-3xl overflow-hidden border shadow-sm transition-all duration-300 ${
                darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
              }`}
            >
              {/* Product Head Photo */}
              <div className="h-56 relative overflow-hidden group">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {car.category}
                </div>
                {/* Rating badge */}
                <div className="absolute bottom-4 right-4 flex items-center space-x-1 glass-dark px-2.5 py-1 rounded-full text-white text-xs font-bold">
                  <Star size={12} className="text-yellow-400 fill-yellow-400" />
                  <span>{car.rating.toFixed(2)}</span>
                </div>
              </div>

              {/* Product Body Details */}
              <div className="p-6 space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-xl font-display">{car.name}</h3>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-550'}`}>
                      {car.brand} • Model {car.model}
                    </p>
                  </div>
                  <div>
                    <span className="text-2xl font-extrabold text-brand-orange">${car.pricePerDay}</span>
                    <span className="text-xs text-slate-400">/day</span>
                  </div>
                </div>

                {/* Specs inline row */}
                <div className="grid grid-cols-3 gap-2 border-y py-4 border-slate-700/20 text-center text-xs">
                  <div className="space-y-1">
                    <p className="text-slate-400 uppercase font-bold text-[9px] tracking-wider">Fuel</p>
                    <p className="font-semibold">{car.fuelType}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-400 uppercase font-bold text-[9px] tracking-wider">Gearbox</p>
                    <p className="font-semibold">{car.transmission}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-400 uppercase font-bold text-[9px] tracking-wider">Seating</p>
                    <p className="font-semibold">{car.seatingCapacity} Passengers</p>
                  </div>
                </div>

                {/* CTA buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to={`/cars/${car.id}`}
                    className={`text-center py-2.5 border rounded-xl text-xs font-semibold transition-colors ${
                      darkMode ? 'border-white/10 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    View Specs
                  </Link>
                  <Link
                    to={`/booking?carId=${car.id}`}
                    className="bg-brand-orange hover:bg-brand-orange-hover text-white text-center py-2.5 rounded-xl text-xs font-semibold transition-transform"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Counters */}
      <section className={`py-16 transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-white' : 'bg-slate-900 text-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-2">
                <p className="text-4xl md:text-5xl font-extrabold text-brand-orange font-display tracking-tight">
                  {stat.number}
                </p>
                <p className="text-xs uppercase font-semibold text-slate-400 tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose VeloRent (Benefits) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Photos layout */}
          <div className="grid grid-cols-2 gap-4 relative">
            <div className="absolute -inset-4 bg-brand-orange/5 rounded-3xl filter blur-xl -z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400"
              alt="Luxury Benz Front View"
              className="rounded-3xl shadow-md w-full h-64 object-cover transform rotate-2 hover:rotate-0 transition-transform duration-300"
            />
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=400"
              alt="Porsche Coastal View"
              className="rounded-3xl shadow-md w-full h-64 object-cover transform mt-8 -rotate-2 hover:rotate-0 transition-transform duration-300"
            />
          </div>

          {/* Core Copy */}
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-orange">
                Premium Standards
              </span>
              <h2 className="text-3xl md:text-4xl font-bold uppercase font-display leading-tight">
                Designed for the Elite Road Commuter
              </h2>
            </div>
            
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              At VeloRent, we do not simply hand over key fobs. We curate driving atmospheres. Every car in our fleet undergoes detailed 120-point mechanical certifications, is fully deep cleaned before scheduling, and comes with full safety features.
            </p>

            <div className="space-y-4">
              {[
                { title: 'Ultimate Mechanical Inspections', desc: 'Active diagnostics guarantees fluid performance on sports models.', Icon: Shield },
                { title: 'Zero Hidden Supplements Policy', desc: 'Your fuel ratios, premium drivers, and local tolls are fully clear.', Icon: DollarSign },
                { title: 'Immediate Airport Valet Drop', desc: 'No terminal line waits. Our professional valet drops keys to your terminal gate.', Icon: Award },
              ].map((benefit, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="p-3 bg-brand-orange/10 rounded-2xl text-brand-orange">
                    <benefit.Icon size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-200 text-sm font-display text-inherit">{benefit.title}</h4>
                    <p className="text-xs text-slate-400">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`py-24 transition-colors duration-300 ${darkMode ? 'bg-dark-surface' : 'bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-orange">
              User Experiences
            </span>
            <h2 className="text-3xl md:text-4xl font-bold uppercase font-display">
              VeloRent Driving Stories
            </h2>
            <div className="w-16 h-1 bg-brand-orange mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-3xl border ${
                  darkMode ? 'bg-dark-bg border-white/5' : 'bg-white border-slate-200'
                } flex flex-col justify-between`}
              >
                <div className="space-y-6">
                  {/* Rating Stars */}
                  <div className="flex space-x-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className={`text-sm italic leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-655'}`}>
                    "{test.comment}"
                  </p>
                </div>
                
                <div className="flex items-center space-x-4 mt-8 pt-6 border-t border-slate-700/10">
                  <img
                    src={test.image}
                    alt={test.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-orange"
                  />
                  <div>
                    <h4 className="font-bold text-sm tracking-tight">{test.name}</h4>
                    <p className="text-xs text-slate-400">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-orange">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold uppercase font-display">
            Frequently Asked Queries
          </h2>
          <div className="w-16 h-1 bg-brand-orange mx-auto rounded-full"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border overflow-hidden transition-all ${
                  darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-semibold text-sm sm:text-base font-display">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={18} className="text-brand-orange" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className={`px-6 pb-6 pt-2 text-xs sm:text-sm leading-relaxed border-t border-dashed ${
                        darkMode ? 'text-slate-400 border-white/5' : 'text-slate-550 border-slate-200'
                      }`}>
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
