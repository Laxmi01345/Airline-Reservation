// src/data/mockFlights.js
export const mockFlights = [
  {
    id: 1,
    airline: 'SkyWings Airlines',
    flightNumber: 'SW101',
    from: 'New York',
    to: 'Los Angeles',
    departure: '08:00',
    arrival: '11:30',
    duration: '5h 30m',
    price: {
      economy: 299,
      business: 899,
      first: 1499
    },
    availableSeats: {
      economy: 45,
      business: 12,
      first: 4
    }
  },
  {
    id: 2,
    airline: 'AeroConnect',
    flightNumber: 'AC205',
    from: 'New York',
    to: 'Los Angeles',
    departure: '14:15',
    arrival: '17:45',
    duration: '5h 30m',
    price: {
      economy: 349,
      business: 999,
      first: 1699
    },
    availableSeats: {
      economy: 23,
      business: 8,
      first: 2
    }
  },
  {
    id: 3,
    airline: 'CloudJet',
    flightNumber: 'CJ302',
    from: 'Chicago',
    to: 'Miami',
    departure: '09:30',
    arrival: '13:15',
    duration: '3h 45m',
    price: {
      economy: 199,
      business: 599,
      first: 999
    },
    availableSeats: {
      economy: 67,
      business: 15,
      first: 6
    }
  }
];

export const airports = [
  { code: 'NYC', name: 'New York', city: 'New York' },
  { code: 'LAX', name: 'Los Angeles', city: 'Los Angeles' },
  { code: 'CHI', name: 'Chicago', city: 'Chicago' },
  { code: 'MIA', name: 'Miami', city: 'Miami' },
  { code: 'SFO', name: 'San Francisco', city: 'San Francisco' },
  { code: 'LAS', name: 'Las Vegas', city: 'Las Vegas' }
];