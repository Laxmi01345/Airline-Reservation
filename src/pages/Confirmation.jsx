// src/pages/Confirmation.jsx
import { useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { useNavigate } from 'react-router-dom';

const Confirmation = () => {
  const { bookingData, selectedFlight, clearBooking } = useBooking();
  const navigate = useNavigate();

  useEffect(() => {
    if (!bookingData || !selectedFlight) {
      navigate('/flights');
    }
  }, [bookingData, selectedFlight, navigate]);

  const generateBookingReference = () => {
    return 'TR' + Math.random().toString(36).substr(2, 6).toUpperCase();
  };

  const handleNewBooking = () => {
    clearBooking();
    navigate('/');
  };

  if (!bookingData || !selectedFlight) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No Booking Found</h2>
          <p className="text-gray-600 mb-6">Please complete a booking first.</p>
          <button 
            onClick={() => navigate('/flights')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
          >
            Book a Flight
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
            <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-600">Your flight has been successfully booked. You should receive a confirmation email shortly.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Booking Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Booking Details</h2>
            
            {/* Booking Reference */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-6">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Booking Reference</p>
                <p className="text-2xl font-bold text-indigo-600">{generateBookingReference()}</p>
              </div>
            </div>

            {/* Flight Information */}
            <div className="border-b border-gray-200 pb-6 mb-6">
              <h3 className="text-lg font-semibold mb-4">Flight Information</h3>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl">
                    {selectedFlight.logo}
                  </div>
                  <div>
                    <p className="font-bold">{selectedFlight.airline}</p>
                    <p className="text-sm text-gray-600">{selectedFlight.duration}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <p className="font-bold text-lg">{selectedFlight.departure}</p>
                    <p className="text-sm text-gray-600">SFO</p>
                    <p className="text-xs text-gray-500">San Francisco</p>
                  </div>
                  <div className="flex-1 px-4">
                    <div className="relative">
                      <div className="h-px bg-gray-300 w-full"></div>
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-indigo-600 rounded-full p-1">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-xs text-center text-gray-500 mt-1">{selectedFlight.stops}</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-lg">{selectedFlight.arrival}</p>
                    <p className="text-sm text-gray-600">NRT</p>
                    <p className="text-xs text-gray-500">Tokyo Narita</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Passenger Information */}
            <div className="border-b border-gray-200 pb-6 mb-6">
              <h3 className="text-lg font-semibold mb-4">Passengers</h3>
              <div className="space-y-2">
                {bookingData.passengers?.map((passenger, index) => (
                  <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded">
                    <span className="font-medium">
                      {passenger.firstName} {passenger.lastName}
                    </span>
                    <span className="text-sm text-gray-600 capitalize">
                      {passenger.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium">{bookingData.contact?.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phone:</span>
                  <span className="font-medium">{bookingData.contact?.phone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Summary</h2>
            
            {/* Cost Breakdown */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Flight Cost</span>
                <span className="font-medium">
                  ${((bookingData.totalCost - (bookingData.baggage?.checkedBags * 30) - (bookingData.totalCost * 0.12 / 1.12)) || 0).toFixed(2)}
                </span>
              </div>
              
              {bookingData.baggage?.checkedBags > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Checked Bags ({bookingData.baggage.checkedBags})
                  </span>
                  <span className="font-medium">
                    ${(bookingData.baggage.checkedBags * 30).toFixed(2)}
                  </span>
                </div>
              )}
              
              <div className="flex justify-between">
                <span className="text-gray-600">Taxes & Fees</span>
                <span className="font-medium">
                  ${((bookingData.totalCost * 0.12 / 1.12) || 0).toFixed(2)}
                </span>
              </div>
              
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Paid</span>
                  <span className="text-green-600">${bookingData.totalCost?.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Payment Status */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-green-800">Payment Successful</p>
                  <p className="text-xs text-green-600">
                    Paid on {new Date(bookingData.bookingDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Important Information */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-blue-900 mb-2">Important Information</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Check-in opens 24 hours before departure</li>
                <li>• Arrive at airport 2 hours before international flights</li>
                <li>• Ensure passport is valid for at least 6 months</li>
                <li>• Check visa requirements for your destination</li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button 
                onClick={() => window.print()}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 px-4 rounded-lg font-medium transition-colors"
              >
                Print Confirmation
              </button>
              
              <button 
                onClick={handleNewBooking}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-200"
              >
                Book Another Flight
              </button>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold mb-4">What's Next?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.83 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h4 className="font-semibold mb-2">Check Your Email</h4>
              <p className="text-sm text-gray-600">Your confirmation email with e-tickets will arrive shortly.</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-semibold mb-2">Online Check-in</h4>
              <p className="text-sm text-gray-600">Check-in online 24 hours before your flight departure.</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h4 className="font-semibold mb-2">Manage Booking</h4>
              <p className="text-sm text-gray-600">View or modify your booking anytime in your dashboard.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;