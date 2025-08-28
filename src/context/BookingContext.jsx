// src/context/BookingContext.jsx
import { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export const BookingProvider = ({ children }) => {
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [searchParams, setSearchParams] = useState({
    from: '',
    to: '',
    departDate: '',
    returnDate: '',
    tripType: 'roundtrip',
    passengers: {
      adults: 1,
      children: 0,
      infants: 0
    },
    class: 'Economy'
  });
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infants: 0
  });
  const [bookingData, setBookingData] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const updateSearchParams = (newParams) => {
    setSearchParams(prev => ({ ...prev, ...newParams }));
  };

  const clearBooking = () => {
    setSelectedFlight(null);
    setSearchParams({
      from: '',
      to: '',
      departDate: '',
      returnDate: '',
      tripType: 'roundtrip',
      passengers: {
        adults: 1,
        children: 0,
        infants: 0
      },
      class: 'Economy'
    });
    setPassengers({
      adults: 1,
      children: 0,
      infants: 0
    });
    setBookingData(null);
    setSelectedSeats([]);
  };

  const value = {
    selectedFlight,
    setSelectedFlight,
    searchParams,
    setSearchParams,
    updateSearchParams,
    passengers,
    setPassengers,
    bookingData,
    setBookingData,
    selectedSeats,
    setSelectedSeats,
    clearBooking
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};