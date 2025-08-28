// src/pages/BookingDetails.jsx
import { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { useNavigate } from 'react-router-dom';

const BookingDetails = () => {
  const { selectedFlight, searchParams, setPassengers, setBookingData } = useBooking();
  const navigate = useNavigate();
  const [passengerForms, setPassengerForms] = useState([]);
  const [contactInfo, setContactInfo] = useState({
    email: '',
    phone: '',
    emergencyContact: {
      name: '',
      phone: '',
      relationship: ''
    }
  });
  const [baggage, setBaggage] = useState({
    checkedBags: 0,
    carryOnBags: 1
  });

  useEffect(() => {
    if (!selectedFlight) {
      navigate('/flights');
      return;
    }

    // Initialize passenger forms based on search params
    const totalPassengers = (searchParams.passengers?.adults || 1) + (searchParams.passengers?.children || 0);
    const forms = Array.from({ length: totalPassengers }, (_, index) => ({
      id: index + 1,
      type: index < (searchParams.passengers?.adults || 1) ? 'adult' : 'child',
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      passportNumber: '',
      nationality: '',
      suffix: '',
      middle: ''
    }));
    setPassengerForms(forms);
  }, [selectedFlight, searchParams, navigate]);

  const handlePassengerChange = (id, field, value) => {
    setPassengerForms(prev =>
      prev.map(form =>
        form.id === id ? { ...form, [field]: value } : form
      )
    );
  };

  const handleContactChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setContactInfo(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setContactInfo(prev => ({ ...prev, [field]: value }));
    }
  };

  const calculateTotal = () => {
    const flightCost = selectedFlight.price * ((searchParams.passengers?.adults || 1) + (searchParams.passengers?.children || 0));
    const baggageCost = baggage.checkedBags * 30;
    const taxes = flightCost * 0.12;
    return flightCost + baggageCost + taxes;
  };

  const handleContinueToPayment = () => {
    const bookingDetails = {
      flight: selectedFlight,
      passengers: passengerForms,
      contact: contactInfo,
      baggage: baggage,
      totalCost: calculateTotal(),
      bookingDate: new Date().toISOString()
    };

    setPassengers(passengerForms);
    setBookingData(bookingDetails);
    navigate('/seats');
  };

  if (!selectedFlight) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No Flight Selected</h2>
          <p className="text-gray-600 mb-6">Please select a flight first.</p>
          <button 
            onClick={() => navigate('/flights')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
          >
            Back to Flights
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 pt-20">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Passenger Information</h1>
              <p className="text-gray-600 mt-1">Enter the required information for each traveler and be sure that it exactly matches the government-issued ID presented at the airport.</p>
            </div>
            <button 
              onClick={() => navigate('/flights')}
              className="text-indigo-600 hover:text-indigo-700 font-medium"
            >
              ← Back to flights
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Passenger Information Forms */}
            {passengerForms.map((passenger, index) => (
              <div key={passenger.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  Passenger {passenger.id} ({passenger.type === 'adult' ? 'Adult' : 'Child'})
                </h3>
                
                <p className="text-sm text-gray-600 mb-6">
                  Seat 7A: The cheapest seat available and 1st checked bag is on the same passenger. Final seat selection is available at an additional cost.
                </p>

                {/* Personal Information */}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First name*
                      </label>
                      <input
                        type="text"
                        value={passenger.firstName}
                        onChange={(e) => handlePassengerChange(passenger.id, 'firstName', e.target.value)}
                        placeholder="First name"
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Middle
                      </label>
                      <input
                        type="text"
                        value={passenger.middle}
                        onChange={(e) => handlePassengerChange(passenger.id, 'middle', e.target.value)}
                        placeholder="Middle"
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last name*
                      </label>
                      <input
                        type="text"
                        value={passenger.lastName}
                        onChange={(e) => handlePassengerChange(passenger.id, 'lastName', e.target.value)}
                        placeholder="Last name"
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Suffix
                      </label>
                      <input
                        type="text"
                        value={passenger.suffix}
                        onChange={(e) => handlePassengerChange(passenger.id, 'suffix', e.target.value)}
                        placeholder="Suffix"
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date of birth*
                      </label>
                      <input
                        type="date"
                        value={passenger.dateOfBirth}
                        onChange={(e) => handlePassengerChange(passenger.id, 'dateOfBirth', e.target.value)}
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email address*
                      </label>
                      <input
                        type="email"
                        value={passenger.id === 1 ? contactInfo.email : ''}
                        onChange={(e) => passenger.id === 1 && handleContactChange('email', e.target.value)}
                        placeholder="Email address"
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone number*
                      </label>
                      <input
                        type="tel"
                        value={passenger.id === 1 ? contactInfo.phone : ''}
                        onChange={(e) => passenger.id === 1 && handleContactChange('phone', e.target.value)}
                        placeholder="Phone number"
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Redress number
                      </label>
                      <input
                        type="text"
                        placeholder="Redress number"
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Known traveler number*
                      </label>
                      <input
                        type="text"
                        placeholder="Known traveler number"
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Emergency Contact Information */}
                {passenger.id === 1 && (
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <h4 className="text-md font-semibold text-gray-900 mb-4">Emergency contact information</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First name*
                        </label>
                        <input
                          type="text"
                          value={contactInfo.emergencyContact.name}
                          onChange={(e) => handleContactChange('emergencyContact.name', e.target.value)}
                          placeholder="First name"
                          className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last name*
                        </label>
                        <input
                          type="text"
                          placeholder="Last name"
                          className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email address
                        </label>
                        <input
                          type="email"
                          placeholder="Email address"
                          className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone number*
                        </label>
                        <input
                          type="tel"
                          value={contactInfo.emergencyContact.phone}
                          onChange={(e) => handleContactChange('emergencyContact.phone', e.target.value)}
                          placeholder="Phone number"
                          className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Bag Information */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h4 className="text-md font-semibold text-gray-900 mb-4">Bag information</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Each passenger's first checked bag can be purchased for $30 on the West coast and $35 for other cities.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                      <div>
                        <p className="font-medium text-gray-900">Carry-on bag</p>
                        <p className="text-sm text-gray-600">Personal item</p>
                      </div>
                      <div className="text-green-600 font-bold">Included</div>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div>
                        <p className="font-medium text-gray-900">First checked bag</p>
                        <p className="text-sm text-gray-600">50 lbs / 23 kgs</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => setBaggage(prev => ({ ...prev, checkedBags: Math.max(0, prev.checkedBags - 1) }))}
                          className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-8 text-center font-medium">{baggage.checkedBags}</span>
                        <button
                          onClick={() => setBaggage(prev => ({ ...prev, checkedBags: Math.min(5, prev.checkedBags + 1) }))}
                          className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Passenger 1 Checkbox */}
                {passenger.id === 1 && (
                  <div className="mt-6">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="mt-1 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                      />
                      <span className="text-sm text-gray-700">
                        Save as Passenger 1
                      </span>
                    </label>
                  </div>
                )}
              </div>
            ))}

            {/* Action Buttons */}
            <div className="flex items-center justify-between">
              <button 
                onClick={() => navigate('/flights')}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
              >
                Save and close
              </button>
              
              <button
                onClick={handleContinueToPayment}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
              >
                Select seats
              </button>
            </div>
          </div>

          {/* Sidebar - Flight Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
              {/* Flight Details */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-xl">
                    {selectedFlight.logo}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{selectedFlight.airline}</p>
                    <p className="text-xs text-gray-600">{selectedFlight.duration}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm mb-4">
                  <div className="text-center">
                    <p className="font-bold text-lg">{selectedFlight.departure}</p>
                    <p className="text-gray-600">SFO</p>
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
                    <p className="text-gray-600">NRT</p>
                  </div>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="border-t pt-4">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      Subtotal
                    </span>
                    <span className="font-medium">$503</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Taxes and Fees</span>
                    <span className="font-medium">$121</span>
                  </div>
                  
                  <div className="border-t pt-2">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-indigo-600">${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;