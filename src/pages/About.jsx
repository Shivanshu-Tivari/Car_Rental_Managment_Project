import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Breadcrumbs from '../components/Breadcrumbs';
import { Award, Shield, Users, Clock, Flame, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const { darkMode } = useContext(AppContext);

  const coreValues = [
    {
      title: 'Precision Fleets',
      desc: 'Our sports catalogs are custom certified, detailed and mechanics tested to peak performance bars.',
      Icon: Flame,
    },
    {
      title: 'Premium Integrity',
      desc: 'What you select is what you drive. Transparent billing guarantees zero surprise surcharges.',
      Icon: Shield,
    },
    {
      title: 'Airport Concierge Valet',
      desc: 'Instant gate delivery eliminates traditional car rental wait lists and vehicle depot lines.',
      Icon: Sparkles,
    },
    {
      title: 'Support Network 24/7',
      desc: 'Our coordination dispatch is online round-the-clock for mechanical or route assistance.',
      Icon: Clock,
    },
  ];

  const team = [
    {
      name: 'Julian Sterling',
      role: 'Founding Director & CEO',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
    },
    {
      name: 'Alexander Cross',
      role: 'Director of Fleet Operations',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    },
    {
      name: 'Sophia Laurent',
      role: 'Lead Concierge Representative',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    },
    {
      name: 'Marcus Kincaid',
      role: 'Head of Mechanical Quality Control',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
    },
  ];

  return (
    <div className={`pt-16 min-h-screen transition-colors duration-300 ${darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-slate-800'}`}>
      <Breadcrumbs paths={[{ name: 'About VeloRent', path: '/about' }]} />

      {/* Corporate Intro Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
          Corporate Identity & Heritage
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold uppercase font-display tracking-tight leading-none">
          Redefining Rental <span className="text-brand-orange">Luminescence</span>
        </h1>
        <div className="w-16 h-1.5 bg-brand-orange mx-auto rounded-full"></div>
        <p className={`max-w-3xl mx-auto text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Established in 2018, VeloRent was initialized to disrupt high-friction, legacy vehicle rental programs. We represent the gold standard for executive traveling, offering an uncompromised collection of carbon-sleek sports editions, heavy SUV off-roaders, and whisper-quiet electric designs. We manage logistics so you can command the asphalt.
        </p>

        {/* Milestone counters row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-12">
          {[
            { value: '50,000+', label: 'Successful Rentals Booked' },
            { value: '99.7%', label: 'Punctuality Valet Rating' },
            { value: '25+', label: 'Luxury Models Curated' },
            { value: '18 Cities', label: 'Western Coast Depot Hubs' },
          ].map((milestone, i) => (
            <div key={i} className={`p-6 rounded-3xl border ${
              darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-200'
            }`}>
              <p className="text-3xl font-extrabold text-brand-orange font-display">{milestone.value}</p>
              <p className="text-xs text-slate-400 mt-1">{milestone.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision & Mission Row split */}
      <section className={`py-20 transition-colors duration-300 ${darkMode ? 'bg-dark-surface' : 'bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className={`p-8 rounded-3xl border space-y-4 ${
            darkMode ? 'bg-dark-bg border-white/5' : 'bg-white border-slate-200'
          }`}>
            <h3 className="font-bold text-lg font-display uppercase tracking-widest text-brand-orange">
              Our Visionary Target
            </h3>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-350' : 'text-slate-655'}`}>
              To lead national premium mobility scales by introducing smart logistics integrations. By eliminating traditional check-in booths, we seek to reduce pick-up delays down to zero, while guaranteeing carbon neutrality targets across 100% of our fleet services before 2030.
            </p>
          </div>

          <div className={`p-8 rounded-3xl border space-y-4 ${
            darkMode ? 'bg-dark-bg border-white/5' : 'bg-white border-slate-200'
          }`}>
            <h3 className="font-bold text-lg font-display uppercase tracking-widest text-brand-orange">
              Corporate Mission
            </h3>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-355' : 'text-slate-655'}`}>
              To manufacture premium driving encounters for our clients. We realize that traveling comfort directly impacts output performance. By keeping our fleets in elite mechanical and cosmetic conditions, we guarantee road safety and driving pleasure for every destination.
            </p>
          </div>

        </div>
      </section>

      {/* Core Values grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold uppercase font-display text-center">Core Pillars of VeloRent</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coreValues.map((value, i) => (
            <div key={i} className="space-y-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 mr-auto ml-auto flex items-center justify-center text-brand-orange">
                <value.Icon size={22} />
              </div>
              <h4 className="font-bold text-base font-display">{value.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed px-2">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate Leadership Team */}
      <section className={`py-20 transition-colors duration-300 ${darkMode ? 'bg-dark-surface' : 'bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Administrative Operations</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase font-display">Leadership Team</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <div
                key={i}
                className={`p-6 rounded-3xl border text-center space-y-4 ${
                  darkMode ? 'bg-dark-bg border-white/5' : 'bg-white border-slate-200'
                }`}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover mr-auto ml-auto border-2 border-brand-orange"
                />
                <div>
                  <h4 className="font-bold text-sm tracking-tight">{member.name}</h4>
                  <p className="text-xs text-slate-450 mt-1">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
