// src/components/flight/FlightSearch.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';

const FlightSearch = () => {
  const navigate = useNavigate();
  const { searchParams, updateSearchParams } = useBooking();
  
  // Initialize formData with safe defaults, ensuring passengers object is always defined
  const [formData, setFormData] = useState(() => {
    const defaultData = {
      from: '',
      to: '',
      departureDate: '',
      returnDate: '',
      tripType: 'round-trip',
      passengers: {
        adults: 1,
        children: 0,
        infants: 0
      },
      class: 'Economy'
    };

    // Safely merge with searchParams
    return {
      ...defaultData,
      ...searchParams,
      passengers: {
        ...defaultData.passengers,
        ...(searchParams?.passengers || {})
      }
    };
  });
  const [isExpanded, setIsExpanded] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePassengerChange = (type, value) => {
    setFormData(prev => ({
      ...prev,
      passengers: {
        ...prev.passengers,
        [type]: parseInt(value)
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSearchParams(formData);
    // Navigate to seat selection instead of flight results
    navigate('/seats');
  };

  const swapLocations = () => {
    setFormData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  // Safe access to passengers with fallback values
  const totalPassengers = (formData.passengers?.adults || 0) + (formData.passengers?.children || 0) + (formData.passengers?.infants || 0);

  const popularDestinations = [
    { city: "New York", country: "USA", code: "NYC", image: "🗽" },
    { city: "London", country: "UK", code: "LON", image: "🇬🇧" },
    { city: "Tokyo", country: "Japan", code: "NRT", image: "🗾" },
    { city: "Paris", country: "France", code: "CDG", image: "🗼" },
    { city: "Dubai", country: "UAE", code: "DXB", image: "🏙️" },
    { city: "Singapore", country: "Singapore", code: "SIN", image: "🦁" }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Main Search Form */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 px-8 py-6">
          <div className="flex items-center justify-between text-white">
            <div>
              <h2 className="text-2xl font-bold mb-1">Search Flights</h2>
              <p className="text-indigo-100">Find the best deals for your next journey</p>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <svg className="w-8 h-8 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          {/* Trip Type Selection */}
          <div className="flex bg-gray-50 rounded-2xl p-1 mb-8 w-fit">
            <label className={`flex items-center px-8 py-3 rounded-xl cursor-pointer transition-all duration-300 ${
              formData.tripType === 'one-way' 
                ? 'bg-white text-indigo-600 shadow-md font-semibold' 
                : 'text-gray-600 hover:text-gray-900'
            }`}>
              <input
                type="radio"
                name="tripType"
                value="one-way"
                checked={formData.tripType === 'one-way'}
                onChange={handleInputChange}
                className="sr-only"
              />
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              One Way
            </label>
            <label className={`flex items-center px-8 py-3 rounded-xl cursor-pointer transition-all duration-300 ${
              formData.tripType === 'round-trip' 
                ? 'bg-white text-indigo-600 shadow-md font-semibold' 
                : 'text-gray-600 hover:text-gray-900'
            }`}>
              <input
                type="radio"
                name="tripType"
                value="round-trip"
                checked={formData.tripType === 'round-trip'}
                onChange={handleInputChange}
                className="sr-only"
              />
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              Round Trip
            </label>
          </div>

          {/* Main Search Fields */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
            {/* From Field */}
            <div className="lg:col-span-3">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <svg className="w-4 h-4 inline mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                From
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="from"
                  value={formData.from}
                  onChange={handleInputChange}
                  placeholder="Departure city"
                  className="w-full p-4 pl-12 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-lg font-medium"
                  required
                />
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
            </div>

            {/* Swap Button */}
            <div className="lg:col-span-1 flex items-end justify-center pb-4">
              <button
                type="button"
                onClick={swapLocations}
                className="p-3 bg-gray-100 hover:bg-indigo-100 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-180 group"
              >
                <svg className="w-5 h-5 text-gray-600 group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </button>
            </div>

            {/* To Field */}
            <div className="lg:col-span-3">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <svg className="w-4 h-4 inline mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                To
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="to"
                  value={formData.to}
                  onChange={handleInputChange}
                  placeholder="Destination city"
                  className="w-full p-4 pl-12 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-lg font-medium"
                  required
                />
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </div>

            {/* Departure Date */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <svg className="w-4 h-4 inline mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Departure
              </label>
              <input
                type="date"
                name="departureDate"
                value={formData.departureDate}
                onChange={handleInputChange}
                min={new Date().toISOString().split('T')[0]}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg font-medium"
                required
              />
            </div>

            {/* Return Date */}
            {formData.tripType === 'round-trip' && (
              <div className="lg:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  <svg className="w-4 h-4 inline mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Return
                </label>
                <input
                  type="date"
                  name="returnDate"
                  value={formData.returnDate}
                  onChange={handleInputChange}
                  min={formData.departureDate}
                  className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-lg font-medium"
                  required={formData.tripType === 'round-trip'}
                />
              </div>
            )}

            {/* Passengers & Class Toggle */}
            <div className={formData.tripType === 'round-trip' ? 'lg:col-span-1' : 'lg:col-span-3'}>
              <label className="block text-sm font-bold text-gray-700 mb-3">
                <svg className="w-4 h-4 inline mr-2 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Travelers
              </label>
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 text-lg font-medium text-left flex items-center justify-between hover:border-orange-300"
              >
                <span>{totalPassengers} Traveler{totalPassengers > 1 ? 's' : ''}, {formData.class}</span>
                <svg className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Expanded Passenger & Class Selection */}
          {isExpanded && (
            <div className="bg-gray-50 rounded-2xl p-6 mb-6 border-2 border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    <svg className="w-4 h-4 inline mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Adults (12+)
                  </label>
                  <select
                    value={formData.passengers.adults}
                    onChange={(e) => handlePassengerChange('adults', e.target.value)}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg"
                  >
                    {[1,2,3,4,5,6,7,8,9].map(num => (
                      <option key={num} value={num}>{num} Adult{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    <svg className="w-4 h-4 inline mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Children (2-11)
                  </label>
                  <select
                    value={formData.passengers.children}
                    onChange={(e) => handlePassengerChange('children', e.target.value)}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-lg"
                  >
                    {[0,1,2,3,4,5,6,7,8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Child' : 'Children'}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    <svg className="w-4 h-4 inline mr-2 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    Infants (0-2)
                  </label>
                  <select
                    value={formData.passengers.infants}
                    onChange={(e) => handlePassengerChange('infants', e.target.value)}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all duration-200 text-lg"
                  >
                    {[0,1,2,3,4].map(num => (
                      <option key={num} value={num}>{num} Infant{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    <svg className="w-4 h-4 inline mr-2 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                    Cabin Class
                  </label>
                  <select
                    name="class"
                    value={formData.class}
                    onChange={handleInputChange}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-lg"
                  >
                    <option value="economy">Economy</option>
                    <option value="premium-economy">Premium Economy</option>
                    <option value="business">Business</option>
                    <option value="first">First Class</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Search Button */}
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <button
              type="submit"
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-12 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 hover:from-indigo-700 hover:via-purple-700 hover:to-blue-700 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl min-w-[200px]"
            >
              <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search Flights
            </button>
            
            {/* Advanced Search Toggle */}
            <button
              type="button"
              className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm flex items-center space-x-2 transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
              </svg>
              <span>Advanced Search</span>
            </button>
          </div>
        </form>
      </div>

      {/* Popular Destinations */}
      <div className="mt-12">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Popular Destinations</h3>
          <p className="text-gray-600">Discover trending travel destinations</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {popularDestinations.map((destination, index) => (
            <button
              key={destination.code}
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, to: destination.city }))}
              className="group p-4 bg-white rounded-2xl border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">
                {destination.image}
              </div>
              <div className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-200">
                {destination.city}
              </div>
              <div className="text-xs text-gray-500">{destination.country}</div>
              <div className="text-xs text-indigo-600 font-mono mt-1">{destination.code}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FlightSearch;