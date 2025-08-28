// src/pages/FlightResults.jsx
import { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { useNavigate } from 'react-router-dom';

const FlightResults = () => {
  const { searchParams, setSelectedFlight } = useBooking();
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [sortBy, setSortBy] = useState('price');
  const [showAllFlights, setShowAllFlights] = useState(false);

  // Mock flight data based on the Tripma design
  useEffect(() => {
    const mockFlights = [
      {
        id: 1,
        airline: 'Hawaiian Airlines',
        logo: '🏖️',
        duration: '16h 45m',
        departure: '7:00 AM',
        arrival: '4:15 PM',
        stops: '1 stop',
        stopDuration: '2h 45m in HNL',
        price: 624,
        type: 'round trip'
      },
      {
        id: 2,
        airline: 'Japan Airlines',
        logo: '🇯🇵',
        duration: '18h 22m',
        departure: '7:35 AM',
        arrival: '12:15 PM',
        stops: '1 stop',
        stopDuration: '10m layover',
        price: 663,
        type: 'round trip'
      },
      {
        id: 3,
        airline: 'Hawaiian Airlines',
        logo: '🏖️',
        duration: '16h 04m',
        departure: '8:20 AM',
        arrival: '2:15 PM',
        stops: '1 stop',
        stopDuration: '1h 50m in PVG',
        price: 690,
        type: 'round trip'
      },
      {
        id: 4,
        airline: 'Delta',
        logo: '🔺',
        duration: '16h 52m',
        departure: '9:47 AM',
        arrival: '4:15 PM',
        stops: '1 stop',
        stopDuration: '4h 05m in ICN',
        price: 756,
        type: 'round trip'
      },
      {
        id: 5,
        airline: 'United Airlines',
        logo: '🌐',
        duration: '16h 05m',
        departure: '11:15 AM',
        arrival: '7:45 PM',
        stops: 'Nonstop',
        stopDuration: '',
        price: 837,
        type: 'round trip'
      },
      {
        id: 6,
        airline: 'American Airlines',
        logo: '🦅',
        duration: '15h 45m',
        departure: '10:35 AM',
        arrival: '8:15 PM',
        stops: 'Nonstop',
        stopDuration: '',
        price: 598,
        type: 'round trip'
      }
    ];
    setFlights(mockFlights);
  }, [searchParams]);

  const priceGridData = [
    { date: '3/12', prices: [37, 58, 95, 58, 56] },
    { date: '3/13', prices: [37, 58, 95, 58, 56] },
    { date: '3/14', prices: [37, 58, 95, 58, 56] },
    { date: '3/15', prices: [37, 58, 95, 58, 56] },
    { date: '3/16', prices: [37, 58, 95, 58, 56] }
  ];

  const displayedFlights = showAllFlights ? flights : flights.slice(0, 4);

  const handleFlightSelect = (flight) => {
    setSelectedFlight(flight);
    navigate('/booking');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Search Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              <span className="font-medium">{searchParams.from || 'SFO'}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span className="font-medium">{searchParams.to || 'NRT'}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-gray-600">Depart - Return</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-gray-600">1 adult</span>
            </div>
            
            <button className="ml-auto px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors">
              Search
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-4 mb-6">
          <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500">
            <option>Max price</option>
            <option>Under $500</option>
            <option>Under $1000</option>
          </select>
          
          <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500">
            <option>Stops</option>
            <option>Nonstop</option>
            <option>1 stop</option>
          </select>
          
          <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500">
            <option>Times</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>
          
          <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500">
            <option>Airlines</option>
            <option>Hawaiian Airlines</option>
            <option>Japan Airlines</option>
            <option>Delta</option>
          </select>
          
          <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500">
            <option>Seat class</option>
            <option>Economy</option>
            <option>Business</option>
            <option>First</option>
          </select>
          
          <button className="px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors">
            More
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Flight Results */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm text-gray-600">Choose a departing flight</h2>
              <h3 className="text-sm text-gray-600">Price grid (flexible dates)</h3>
            </div>

            {/* Flight List */}
            <div className="space-y-4 mb-8">
              {displayedFlights.map((flight, index) => (
                <div 
                  key={flight.id}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                  onClick={() => handleFlightSelect(flight)}
                >
                  <div className="flex items-center justify-between">
                    {/* Airline Logo and Info */}
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-lg">
                        {flight.logo}
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">{flight.duration}</p>
                        <p className="text-xs text-gray-500">{flight.airline}</p>
                      </div>
                    </div>

                    {/* Flight Times */}
                    <div className="text-center">
                      <div className="flex items-center space-x-8">
                        <div>
                          <p className="font-bold text-lg">{flight.departure}</p>
                        </div>
                        <div className="flex-1 relative">
                          <div className="h-px bg-gray-300 w-full"></div>
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-2">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                          </div>
                        </div>
                        <div>
                          <p className="font-bold text-lg">{flight.arrival}</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm text-indigo-600 font-medium">{flight.stops}</p>
                        {flight.stopDuration && (
                          <p className="text-xs text-gray-500">{flight.stopDuration}</p>
                        )}
                      </div>
                    </div>

                    {/* Price and Select Button */}
                    <div className="text-right">
                      <p className="text-2xl font-bold">${flight.price}</p>
                      <p className="text-sm text-gray-500 mb-2">{flight.type}</p>
                      <button 
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 group-hover:scale-105"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFlightSelect(flight);
                        }}
                      >
                        Select Flight
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Show All Flights Button */}
            {!showAllFlights && flights.length > 4 && (
              <div className="text-center">
                <button 
                  onClick={() => setShowAllFlights(true)}
                  className="px-6 py-3 border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white font-medium rounded-lg transition-colors"
                >
                  Show all flights
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Price Grid */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="grid grid-cols-5 gap-1 mb-4">
                {['3/12', '3/13', '3/14', '3/15', '3/16'].map((date) => (
                  <div key={date} className="text-center text-xs text-gray-500 py-2">
                    {date}
                  </div>
                ))}
              </div>
              
              <div className="space-y-1">
                {[
                  [37, 58, 95, 58, 56],
                  [37, 58, 95, 58, 56],
                  [37, 58, 95, 58, 56],
                  [37, 58, 95, 58, 56],
                  [37, 58, 95, 58, 56]
                ].map((row, rowIndex) => (
                  <div key={rowIndex} className="grid grid-cols-5 gap-1">
                    {row.map((price, colIndex) => (
                      <div 
                        key={colIndex}
                        className="text-center py-2 text-xs bg-gray-50 hover:bg-indigo-100 cursor-pointer rounded transition-colors"
                      >
                        ${price}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Price History Chart */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-4">Price history</h3>
              <div className="relative h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-end justify-center p-4">
                <svg className="w-full h-full" viewBox="0 0 300 100">
                  <path 
                    d="M 10,80 Q 50,40 100,60 T 200,50 T 290,70" 
                    stroke="rgb(99, 102, 241)" 
                    strokeWidth="3" 
                    fill="none"
                  />
                  <defs>
                    <linearGradient id="area-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgb(99, 102, 241)" stopOpacity="0.3"/>
                      <stop offset="100%" stopColor="rgb(99, 102, 241)" stopOpacity="0.1"/>
                    </linearGradient>
                  </defs>
                  <path 
                    d="M 10,80 Q 50,40 100,60 T 200,50 T 290,70 L 290,100 L 10,100 Z" 
                    fill="url(#area-gradient)"
                  />
                </svg>
              </div>
            </div>

            {/* Price Rating */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-4">Price rating</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Buy soon</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                    1% below
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  We recommend booking soon. The average cost of this flight is $750, but could rise 18% to $885 in two weeks.
                </p>
                <p className="text-sm text-gray-600">
                  Tripma analyzes thousands of flights, prices, and trends to ensure you get the best deal.
                </p>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="aspect-square bg-gradient-to-br from-indigo-200 via-purple-200 to-blue-200 rounded-lg relative overflow-hidden">
                {/* World Map SVG Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-300/30 to-purple-300/30">
                  <svg className="w-full h-full" viewBox="0 0 200 200">
                    {/* Simplified world map paths */}
                    <path d="M20,80 Q40,60 80,70 Q120,65 160,75 Q180,80 190,90" 
                          stroke="rgba(99, 102, 241, 0.6)" 
                          strokeWidth="2" 
                          fill="none" 
                          strokeDasharray="5,5"/>
                    
                    {/* Flight route indicator */}
                    <circle cx="40" cy="70" r="4" fill="rgb(99, 102, 241)"/>
                    <circle cx="160" cy="75" r="4" fill="rgb(168, 85, 247)"/>
                    
                    {/* Airport codes */}
                    <text x="35" y="85" fontSize="8" fill="rgb(99, 102, 241)" fontWeight="bold">NRT</text>
                    <text x="155" y="90" fontSize="8" fill="rgb(168, 85, 247)" fontWeight="bold">SFO</text>
                  </svg>
                </div>
                
                {/* Map decorative elements */}
                <div className="absolute top-4 left-4 w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                <div className="absolute bottom-6 right-6 w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightResults;