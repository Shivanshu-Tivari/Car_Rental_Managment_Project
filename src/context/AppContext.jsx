import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Sync Dark Mode state
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('car_rental_dark_mode');
    if (saved !== null) return saved === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Sync Favorites state
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('car_rental_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync Bookings state
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('car_rental_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync User session
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('car_rental_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Update HTML class when Dark Mode changes
  useEffect(() => {
    localStorage.setItem('car_rental_dark_mode', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Sync favorites to localStorage
  useEffect(() => {
    localStorage.setItem('car_rental_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Sync bookings to localStorage
  useEffect(() => {
    localStorage.setItem('car_rental_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Sync user session to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('car_rental_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('car_rental_user');
    }
  }, [user]);

  // Toggle Dark Mode
  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Toggle Favorites
  const toggleFavorite = (carId) => {
    setFavorites((prev) =>
      prev.includes(carId) ? prev.filter((id) => id !== carId) : [...prev, carId]
    );
  };

  // Add a new booking
  const addBooking = (bookingDetails) => {
    const newBooking = {
      id: `BK-${Math.floor(100000 + Math.random() * 900000)}`,
      dateBooked: new Date().toISOString().split('T')[0],
      ...bookingDetails,
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  // Authenticate Mock Operations
  const loginUser = (email, name = 'John Doe') => {
    setUser({ name, email, phone: '+1 (555) 019-2834' });
    return true;
  };

  const signupUser = (name, email, phone) => {
    setUser({ name, email, phone });
    return true;
  };

  const logoutUser = () => {
    setUser(null);
  };

  return (
    <AppContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        favorites,
        toggleFavorite,
        bookings,
        addBooking,
        user,
        loginUser,
        signupUser,
        logoutUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
