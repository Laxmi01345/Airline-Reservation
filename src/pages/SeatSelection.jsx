// src/pages/SeatSelection.jsx
import { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { useNavigate } from 'react-router-dom';

const SeatSelection = () => {
  const { selectedFlight, searchParams, passengers, setSelectedSeats, setPassengers, bookingData } = useBooking();
  const navigate = useNavigate();
  const [localSelectedSeats, setLocalSelectedSeats] = useState([]);
  
  // Add local passenger state with default of 1 adult
  const [localPassengers, setLocalPassengers] = useState({
    adults: passengers?.adults || 1,
    children: passengers?.children || 0,
    infants: passengers?.infants || 0
  });
  
  // Add passenger selector visibility state
  const [showPassengerSelector, setShowPassengerSelector] = useState(false);

  // Calculate pricing
  const basePrice = 299;
  const childDiscount = 0.75;
  const infantDiscount = 0.1;

  const calculateTotalPrice = () => {
    const adultPrice = localPassengers.adults * basePrice;
    const childPrice = localPassengers.children * (basePrice * childDiscount);
    const infantPrice = localPassengers.infants * (basePrice * infantDiscount);
    return adultPrice + childPrice + infantPrice;
  };

  const handlePassengerChange = (type, value) => {
    const newPassengers = {
      ...localPassengers,
      [type]: parseInt(value)
    };
    setLocalPassengers(newPassengers);
    setPassengers(newPassengers);
    
    // Clear selected seats when passenger count changes
    setLocalSelectedSeats([]);
  };

  useEffect(() => {
    if (!selectedFlight || !bookingData) {
      navigate('/flights');
    }
  }, [selectedFlight, bookingData, navigate]);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Generate seat map (simplified version)
  const generateSeatMap = () => {
    const rows = 30;
    const seatsPerRow = 6;
    const seats = [];
    
    for (let row = 1; row <= rows; row++) {
      const rowSeats = [];
      const seatLetters = ['A', 'B', 'C', 'D', 'E', 'F'];
      
      for (let col = 0; col < seatsPerRow; col++) {
        const seatId = `${row}${seatLetters[col]}`;
        const isOccupied = Math.random() < 0.3; // 30% occupied randomly
        const isSelected = localSelectedSeats.includes(seatId);
        const seatClass = row <= 3 ? 'business' : 'economy';
        
        rowSeats.push({
          id: seatId,
          row,
          letter: seatLetters[col],
          isOccupied,
          isSelected,
          class: seatClass,
          price: seatClass === 'business' ? 150 : 0
        });
      }
      seats.push(rowSeats);
    }
    
    return seats;
  };

  const [seatMap] = useState(generateSeatMap());

  const handleSeatClick = (seatId, isOccupied) => {
    if (isOccupied) return;
    
    const totalPassengers = localPassengers.adults + localPassengers.children + localPassengers.infants;
    const newSelectedSeats = [...localSelectedSeats];
    const seatIndex = newSelectedSeats.indexOf(seatId);
    
    if (seatIndex > -1) {
      // Remove seat if already selected
      newSelectedSeats.splice(seatIndex, 1);
    } else {
      // Add seat only if we haven't reached the passenger limit
      if (newSelectedSeats.length < totalPassengers) {
        newSelectedSeats.push(seatId);
      } else {
        // Show alert when trying to select more seats than passengers
        alert(`You can only select ${totalPassengers} seats for ${totalPassengers} passengers.`);
        return;
      }
    }
    
    setLocalSelectedSeats(newSelectedSeats);
  };

  const handleContinueToPayment = () => {
    setSelectedSeats(localSelectedSeats);
    navigate('/payment');
  };

  const getSeatClass = (seat) => {
    let baseClass = "w-8 h-8 m-1 rounded cursor-pointer transition-all duration-200 flex items-center justify-center text-xs font-medium relative ";
    
    if (seat.isOccupied) {
      baseClass += "bg-gray-400 text-white cursor-not-allowed";
    } else if (seat.isSelected) {
      baseClass += "bg-blue-900 text-white transform scale-110 shadow-xl border-2 border-blue-700 ring-2 ring-blue-300";
    } else if (seat.class === 'business') {
      baseClass += "bg-cyan-100 text-cyan-700 hover:bg-cyan-200 border-2 border-cyan-300 hover:scale-105";
    } else {
      baseClass += "bg-green-100 text-green-700 hover:bg-green-200 border-2 border-green-300 hover:scale-105";
    }
    
    return baseClass;
  };

  const totalPassengers = localPassengers.adults + localPassengers.children + localPassengers.infants;

  // Add debug logging
  console.log('Current passengers:', localPassengers);
  console.log('Total passengers:', totalPassengers);
  console.log('Selected seats:', localSelectedSeats);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 pt-20">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">Select Your Seats</h1>
              <div className="text-sm text-gray-600">
                {totalPassengers} Passenger{totalPassengers > 1 ? 's' : ''}
              </div>
            </div>
            <button 
              onClick={() => navigate('/')}
              className="text-indigo-600 hover:text-indigo-700 font-medium"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* PASSENGER SELECTION SECTION - This is where you select passengers! */}
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <svg className="w-6 h-6 mr-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              STEP 1: Select Number of Passengers
            </h2>
            <button
              onClick={() => setShowPassengerSelector(!showPassengerSelector)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium flex items-center transition-colors"
            >
              {totalPassengers} Passenger{totalPassengers > 1 ? 's' : ''} Selected
              <svg className={`w-4 h-4 ml-2 transition-transform ${showPassengerSelector ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Passenger Selection Dropdowns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-100">
            {/* Adults */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-indigo-100">
              <label className="block text-lg font-bold text-gray-700 mb-4">
                <svg className="w-5 h-5 inline mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Adults (12+)
              </label>
              <div className="text-sm text-gray-600 mb-3">${basePrice} per person</div>
              <select
                value={localPassengers.adults}
                onChange={(e) => handlePassengerChange('adults', e.target.value)}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg font-medium"
              >
                {[1,2,3,4,5,6,7,8,9].map(num => (
                  <option key={num} value={num}>{num} Adult{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            {/* Children */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-green-100">
              <label className="block text-lg font-bold text-gray-700 mb-4">
                <svg className="w-5 h-5 inline mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Children (2-11)
              </label>
              <div className="text-sm text-gray-600 mb-3">${Math.round(basePrice * childDiscount)} per person</div>
              <select
                value={localPassengers.children}
                onChange={(e) => handlePassengerChange('children', e.target.value)}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-lg font-medium"
              >
                {[0,1,2,3,4,5,6,7,8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Child' : 'Children'}</option>
                ))}
              </select>
            </div>

            {/* Infants */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-pink-100">
              <label className="block text-lg font-bold text-gray-700 mb-4">
                <svg className="w-5 h-5 inline mr-2 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Infants (0-2)
              </label>
              <div className="text-sm text-gray-600 mb-3">${Math.round(basePrice * infantDiscount)} per person</div>
              <select
                value={localPassengers.infants}
                onChange={(e) => handlePassengerChange('infants', e.target.value)}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all duration-200 text-lg font-medium"
              >
                {[0,1,2,3,4].map(num => (
                  <option key={num} value={num}>{num} Infant{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Price Summary */}
          <div className="mt-6 p-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl text-white">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">Total Flight Cost</h3>
                <div className="text-indigo-100 mt-1">
                  {localPassengers.adults} Adult{localPassengers.adults > 1 ? 's' : ''} 
                  {localPassengers.children > 0 && `, ${localPassengers.children} Child${localPassengers.children > 1 ? 'ren' : ''}`}
                  {localPassengers.infants > 0 && `, ${localPassengers.infants} Infant${localPassengers.infants > 1 ? 's' : ''}`}
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">${calculateTotalPrice().toFixed(2)}</div>
                <div className="text-indigo-100">for {totalPassengers} passenger{totalPassengers > 1 ? 's' : ''}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Instruction Message */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-bold text-yellow-800">STEP 2: Select Your Seats</h3>
              <p className="text-yellow-700">
                You have selected {totalPassengers} passenger{totalPassengers > 1 ? 's' : ''}. 
                Please select exactly {totalPassengers} seat{totalPassengers > 1 ? 's' : ''} below.
                Currently selected: {localSelectedSeats.length} seat{localSelectedSeats.length > 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Seat Map */}
          <div className="lg:col-span-3">
            {/* Aircraft Layout */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="relative">
                {/* Aircraft Shape */}
                <div className="bg-gradient-to-b from-indigo-100 to-purple-100 rounded-t-full mx-auto w-80 h-20 mb-4"></div>
                
                {/* Seat Map */}
                <div className="space-y-1">
                  {seatMap.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center items-center space-x-2">
                      <div className="w-8 text-center text-xs text-gray-500 font-medium">
                        {row[0].row}
                      </div>
                      
                      {/* Left seats (A, B, C) */}
                      <div className="flex">
                        {row.slice(0, 3).map((seat) => (
                          <button
                            key={seat.id}
                            onClick={() => handleSeatClick(seat.id, seat.isOccupied)}
                            className={getSeatClass(seat)}
                            disabled={seat.isOccupied}
                            title={`Seat ${seat.id} ${seat.class === 'business' ? '(Business Class)' : '(Economy)'}`}
                          >
                            {seat.isSelected ? (
                              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            ) : (
                              seat.letter
                            )}
                          </button>
                        ))}
                      </div>
                      
                      {/* Aisle */}
                      <div className="w-8"></div>
                      
                      {/* Right seats (D, E, F) */}
                      <div className="flex">
                        {row.slice(3, 6).map((seat) => (
                          <button
                            key={seat.id}
                            onClick={() => handleSeatClick(seat.id, seat.isOccupied)}
                            className={getSeatClass(seat)}
                            disabled={seat.isOccupied}
                            title={`Seat ${seat.id} ${seat.class === 'business' ? '(Business Class)' : '(Economy)'}`}
                          >
                            {seat.isSelected ? (
                              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            ) : (
                              seat.letter
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Seat Classes */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-4">Seat Classes</h3>
              
              {/* Economy Class */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="flex space-x-1">
                    <div className="w-6 h-6 bg-green-100 border-2 border-green-300 rounded"></div>
                    <div className="w-6 h-6 bg-green-100 border-2 border-green-300 rounded"></div>
                    <div className="w-6 h-6 bg-green-100 border-2 border-green-300 rounded"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Economy</h4>
                    <p className="text-xs text-gray-600">Current</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-3">
                  Rest and relax during your flight with extended leg room, personalized service, and a multi-course meal service.
                </p>
                <ul className="space-y-1 text-xs text-gray-600">
                  <li>• Built-in entertainment system</li>
                  <li>• Complimentary snacks and drinks</li>
                  <li>• One free carry-on and personal item</li>
                </ul>
              </div>

              {/* Business Class */}
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="flex space-x-1">
                    <div className="w-6 h-6 bg-cyan-100 border-2 border-cyan-300 rounded"></div>
                    <div className="w-6 h-6 bg-cyan-100 border-2 border-cyan-300 rounded"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Business class</h4>
                    <p className="text-xs text-indigo-600">+$150 per person</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-3">
                  Rest and relax during your flight with extended leg room, personalized service, and a multi-course meal service.
                </p>
                <ul className="space-y-1 text-xs text-gray-600">
                  <li className="text-green-600">• Extended leg room</li>
                  <li className="text-green-600">• First two checked bags free</li>
                  <li className="text-green-600">• Priority boarding</li>
                  <li className="text-green-600">• Personalized service</li>
                  <li className="text-green-600">• Enhanced food and drink service</li>
                  <li className="text-green-600">• Seats that recline 40% more than economy</li>
                </ul>
              </div>
            </div>

            {/* Legend */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-4">Legend</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-green-100 border-2 border-green-300 rounded"></div>
                  <span>Available Economy</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-cyan-100 border-2 border-cyan-300 rounded"></div>
                  <span>Available Business</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-indigo-600 rounded"></div>
                  <span>Selected</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gray-400 rounded"></div>
                  <span>Occupied</span>
                </div>
              </div>
            </div>

            {/* Selected Seats Summary */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-4">Selected Seats</h3>
              {localSelectedSeats.length > 0 ? (
                <div className="space-y-2">
                  {localSelectedSeats.map((seatId, index) => (
                    <div key={seatId} className="flex justify-between items-center text-sm bg-indigo-50 p-2 rounded">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 text-indigo-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Passenger {index + 1}
                      </span>
                      <span className="font-medium text-indigo-600">{seatId}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-sm">No seats selected</p>
              )}
              
              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Seat upgrade</span>
                  <span className="font-semibold">$0</span>
                </div>
              </div>
              
              <div className="mt-2 p-3 bg-blue-50 rounded-lg">
                <div className="text-sm text-blue-800">
                  <strong>Selected:</strong> {localSelectedSeats.length} of {totalPassengers} seats
                </div>
                {localSelectedSeats.length < totalPassengers && (
                  <div className="text-xs text-blue-600 mt-1">
                    Please select {totalPassengers - localSelectedSeats.length} more seat(s)
                  </div>
                )}
                {localSelectedSeats.length === totalPassengers && (
                  <div className="text-xs text-green-600 mt-1 flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    All seats selected!
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button 
                onClick={() => navigate('/booking')}
                className="w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
              >
                Save and close
              </button>
              
              <button
                onClick={handleContinueToPayment}
                disabled={localSelectedSeats.length !== totalPassengers}
                className={`w-full px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  localSelectedSeats.length === totalPassengers
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white transform hover:scale-105 shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {localSelectedSeats.length === totalPassengers 
                  ? 'Continue to Payment' 
                  : `Select ${totalPassengers - localSelectedSeats.length} more seat(s)`
                }
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;