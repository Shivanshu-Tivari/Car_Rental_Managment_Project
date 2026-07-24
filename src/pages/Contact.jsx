import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Breadcrumbs from '../components/Breadcrumbs';
import { Mail, Phone, MapPin, Clock, Send, ShieldCheck, HelpCircle } from 'lucide-react';

const Contact = () => {
  const { darkMode } = useContext(AppContext);

  // Input states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  // Submit Feedback Alert
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && subject && message) {
      setSubmitting(true);
      setTimeout(() => {
        setSubmitting(false);
        setSuccess(true);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        // Alert clears after 5s
        setTimeout(() => setSuccess(false), 5000);
      }, 1200);
    }
  };

  return (
    <div className={`pt-16 min-h-screen transition-colors duration-300 ${darkMode ? 'bg-dark-bg text-white' : 'bg-light-bg text-slate-800'}`}>
      <Breadcrumbs paths={[{ name: 'Contact Us', path: '/contact' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-extrabold uppercase font-display mb-10 text-center">Get in Touch</h2>

        {/* Contact Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Info columns & Maps placeholder */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Hour Card */}
            <div className={`p-6 rounded-3xl border space-y-4 ${
              darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-205'
            }`}>
              <h3 className="font-bold text-sm tracking-widest uppercase text-brand-orange">Depot Assistance Channels</h3>
              <div className="space-y-4 text-xs">
                <div className="flex items-start space-x-3">
                  <MapPin size={18} className="text-brand-orange flex-shrink-0" />
                  <div>
                    <h5 className="font-semibold text-sm">Headquarters Address</h5>
                    <p className="text-slate-400 mt-0.5">100 Premium Plaza, Beverly Hills, CA 90210</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone size={18} className="text-brand-orange flex-shrink-0" />
                  <div>
                    <h5 className="font-semibold text-sm">Telephone Hotline</h5>
                    <p className="text-slate-400 mt-0.5">+1 (555) VELO-RENT</p>
                    <p className="text-slate-400">+1 (555) 895-3453</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail size={18} className="text-brand-orange flex-shrink-0" />
                  <div>
                    <h5 className="font-semibold text-sm">Support Email</h5>
                    <p className="text-slate-400 mt-0.5">booking@velorent.com</p>
                    <p className="text-slate-400">concierge@velorent.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock size={18} className="text-brand-orange flex-shrink-0" />
                  <div>
                    <h5 className="font-semibold text-sm">Working Schedule</h5>
                    <p className="text-slate-400 mt-0.5">Mon - Fri: 07:00 AM - 10:00 PM PST</p>
                    <p className="text-slate-400">Sat - Sun: 08:00 AM - 08:00 PM PST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Mock layout Card */}
            <div className={`p-4 rounded-3xl border h-64 overflow-hidden relative group ${
              darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-205'
            }`}>
              {/* Map picture layout placeholder */}
              <div className="absolute inset-0 bg-slate-700/10 flex items-center justify-center pointer-events-none">
                <div className="text-center p-4">
                  <MapPin size={28} className="text-brand-orange mx-auto animate-bounce" />
                  <p className="text-xs font-bold font-display uppercase tracking-widest mt-2">Map Registry Area</p>
                  <p className="text-[10px] text-slate-500">Beverly Hills High Corridor</p>
                </div>
              </div>
              <iframe
                title="Mock Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.7601614061803!2d-118.4042838!3d34.068921000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147bb%3A0xad511d5db9c31cc8!2sBeverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-70 group-hover:opacity-90 transition-opacity"
              ></iframe>
            </div>

          </div>

          {/* RIGHT: Inquiry Input Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
                darkMode ? 'bg-dark-surface border-white/5' : 'bg-white border-slate-205'
              }`}
            >
              <h3 className="font-bold font-display uppercase text-lg tracking-wider text-glow flex items-center gap-2 pb-3 border-b border-slate-700/10">
                Send Inquiry Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold text-slate-400">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Richard Nixon"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                      darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                    }`}
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold text-slate-400">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="richard@example.com"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                      darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                    }`}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-slate-400">Subject Heading</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Executive Corporate Fleet Contracts"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                    darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                  }`}
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-slate-400">Message Body</label>
                <textarea
                  rows="5"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type clear descriptions of your inquiry, rental extensions or custom fleet reservations..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brand-orange ${
                    darkMode ? 'bg-slate-900 border-slate-750' : 'bg-white border-slate-300'
                  }`}
                ></textarea>
              </div>

              {/* Form responses alerts */}
              {success && (
                <div className="flex items-center space-x-2 text-emerald-400 bg-emerald-500/10 p-4 border border-emerald-500/15 rounded-xl text-xs font-semibold">
                  <ShieldCheck size={18} className="flex-shrink-0" />
                  <span>Success! Inquiry dispatched safely. Representative will email shortly.</span>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white text-center py-4 rounded-2xl block font-semibold text-sm shadow-md hover:shadow-[0_4px_16px_rgba(255,77,28,0.25)] transition-all flex items-center justify-center"
              >
                {submitting ? (
                  <span>Dispatching Message...</span>
                ) : (
                  <span className="flex items-center gap-1.5"><Send size={15} /> Dispatch Message</span>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
