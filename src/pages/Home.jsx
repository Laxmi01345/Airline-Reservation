// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import FlightSearchForm from '../components/flight/FlightSearch';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [searchVisible, setSearchVisible] = useState(false);

  useEffect(() => {
    // Trigger animations on component mount
    const timer1 = setTimeout(() => setIsVisible(true), 300);
    const timer2 = setTimeout(() => setSearchVisible(true), 800);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const destinations = [
    {
      id: 1,
      title: "Paris",
      subtitle: "City of Light",
      image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Experience the romance and elegance of Paris with its iconic landmarks and world-class cuisine."
    },
    {
      id: 2,
      title: "Singapore",
      subtitle: "Marina Bay",
      image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Discover the perfect blend of modernity and tradition in this stunning Southeast Asian metropolis."
    },
    {
      id: 3,
      title: "Kyoto",
      subtitle: "Ancient Japan",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Immerse yourself in the serene beauty of traditional Japanese culture and architecture."
    },
    {
      id: 4,
      title: "Bali",
      subtitle: "Island Paradise",
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Relax in tropical paradise with stunning beaches, rice terraces, and spiritual temples."
    },
    {
      id: 5,
      title: "Santorini",
      subtitle: "Greek Islands",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Marvel at the breathtaking sunsets and white-washed buildings overlooking the Aegean Sea."
    },
    {
      id: 6,
      title: "Morocco",
      subtitle: "Desert Adventure",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Explore vibrant markets, ancient cities, and the vast beauty of the Sahara Desert."
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      comment: "Amazing service! The booking process was smooth and the customer support was exceptional. Highly recommended for all your travel needs.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 2,
      name: "Michael Chen",
      rating: 5,
      comment: "Best flight booking experience I've ever had. Great prices, easy to use interface, and excellent customer service throughout the journey.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 3,
      name: "Emma Williams",
      rating: 5,
      comment: "Found the perfect flights for my family vacation. The website is user-friendly and the deals are unbeatable. Will definitely use again!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 text-white overflow-hidden min-h-screen flex items-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 right-20 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-pink-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        </div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-32 text-center z-10">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <h1 className="text-7xl font-bold mb-8 leading-tight">
              <span className="inline-block animate-bounce" style={{animationDelay: '0.1s'}}>Your</span>{' '}
              <span className="inline-block animate-bounce" style={{animationDelay: '0.2s'}}>Journey</span><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 inline-block animate-bounce" style={{animationDelay: '0.3s'}}>
                begins Here
              </span>
            </h1>
            <div className={`transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <p className="text-xl mb-12 max-w-2xl mx-auto leading-relaxed opacity-90">
                Discover amazing destinations around the world and create unforgettable memories with our premium flight booking service
              </p>
            </div>
          </div>

          {/* Animated Scroll Indicator */}
          <div className={`absolute bottom-10 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="animate-bounce">
              <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Flight Search Section with Enhanced Animations */}
      <div className="max-w-6xl mx-auto px-4 -mt-32 relative z-20 mb-24">
        <div className={`transform transition-all duration-1000 ${searchVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'}`}>
          <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-gray-100 hover:shadow-3xl transition-all duration-500 group">
            {/* Search Form Header */}
            <div className="text-center mb-8 transform group-hover:scale-105 transition-transform duration-300">
              <div className="inline-flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl mb-4">
                <svg className="w-8 h-8 text-indigo-600 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Find Your Perfect Flight
                </h2>
              </div>
              <p className="text-gray-600 text-lg">Start your adventure with just a few clicks</p>
            </div>
            
            <FlightSearchForm />
          </div>
        </div>
      </div>

      {/* Destinations Grid with Staggered Animations */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16 transform transition-all duration-1000 opacity-0 translate-y-10 animate-fadeInUp">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Explore Amazing Destinations</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From bustling cities to serene landscapes, discover your next adventure with our curated selection of top destinations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {destinations.map((destination, index) => (
            <div 
              key={destination.id} 
              className="group cursor-pointer transform transition-all duration-700 opacity-0 translate-y-20 animate-fadeInUp"
              style={{animationDelay: `${index * 200}ms`, animationFillMode: 'forwards'}}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 hover:rotate-1">
                <img 
                  src={destination.image} 
                  alt={destination.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold mb-1 transform translate-x-2 group-hover:translate-x-0 transition-transform duration-300">{destination.title}</h3>
                  <p className="text-sm text-gray-200 mb-3 transform translate-x-4 group-hover:translate-x-0 transition-transform duration-300 delay-75">{destination.subtitle}</p>
                  <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150 leading-relaxed">{destination.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Large Featured Destination with Parallax Effect */}
        <div className="relative overflow-hidden rounded-2xl shadow-2xl mb-20 group cursor-pointer">
          <div className="relative h-96 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
              alt="African Safari"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-2xl mx-auto px-8 text-white transform transition-all duration-500 group-hover:translate-x-4">
                <h3 className="text-5xl font-bold mb-6 transform transition-all duration-500 group-hover:scale-105">African Safari Adventure</h3>
                <p className="text-xl mb-8 leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                  Experience the wild beauty of Africa with breathtaking landscapes, incredible wildlife, and unforgettable sunsets that will stay with you forever.
                </p>
                <Link 
                  to="/search"
                  className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 hover:rotate-1 shadow-lg hover:shadow-2xl"
                >
                  <svg className="w-6 h-6 mr-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  Explore Now
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action with Floating Animation */}
        <div className="text-center mb-20">
          <Link 
            to="/search"
            className="inline-flex items-center px-12 py-5 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 hover:from-indigo-700 hover:via-purple-700 hover:to-blue-700 text-white font-bold text-xl rounded-full transition-all duration-300 transform hover:scale-110 hover:-translate-y-2 shadow-2xl hover:shadow-3xl animate-pulse"
          >
            <svg className="w-7 h-7 mr-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            Start Your Journey
          </Link>
        </div>
      </div>

      {/* Testimonials Section with Enhanced Animations */}
      <div className="bg-gradient-to-br from-gray-50 to-blue-50/30 py-20 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 right-10 w-64 h-64 bg-indigo-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16 transform transition-all duration-1000 opacity-0 translate-y-10 animate-fadeInUp">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">What Our Travelers Say</h2>
            <p className="text-xl text-gray-600">Join thousands of satisfied customers who trust us with their travel dreams</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1 opacity-0 translate-y-20 animate-fadeInUp group"
                style={{animationDelay: `${index * 300}ms`, animationFillMode: 'forwards'}}
              >
                <div className="flex items-center mb-6 transform group-hover:scale-105 transition-transform duration-300">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4 border-4 border-indigo-100 group-hover:border-indigo-300 transition-colors duration-300"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg 
                          key={i} 
                          className="w-5 h-5 fill-current transform hover:scale-125 transition-transform duration-200" 
                          viewBox="0 0 20 20"
                          style={{animationDelay: `${i * 100}ms`}}
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">{testimonial.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section with Enhanced Animations */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16 transform transition-all duration-1000 opacity-0 translate-y-10 animate-fadeInUp">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Why Choose KusmL?</h2>
          <p className="text-xl text-gray-600">Experience the difference with our premium travel services</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
              title: "Smart Search",
              description: "Find the perfect flight with our AI-powered search engine that compares thousands of options in seconds",
              gradient: "from-blue-500 to-indigo-600",
              delay: "0ms"
            },
            {
              icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
              title: "Secure & Safe",
              description: "Your payment and personal information is protected with bank-level security and encryption",
              gradient: "from-green-500 to-emerald-600",
              delay: "200ms"
            },
            {
              icon: "M13 10V3L4 14h7v7l9-11h-7z",
              title: "Instant Booking",
              description: "Get your tickets confirmed immediately with instant booking and receive your e-tickets right away",
              gradient: "from-purple-500 to-pink-600",
              delay: "400ms"
            }
          ].map((feature, index) => (
            <div 
              key={index}
              className="text-center group transform transition-all duration-700 opacity-0 translate-y-20 animate-fadeInUp hover:scale-105"
              style={{animationDelay: feature.delay, animationFillMode: 'forwards'}}
            >
              <div className={`bg-gradient-to-br ${feature.gradient} p-8 rounded-3xl w-24 h-24 mx-auto mb-8 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg group-hover:shadow-2xl`}>
                <svg className="w-12 h-12 text-white transform group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-6 text-gray-900 group-hover:text-indigo-600 transition-colors duration-300">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg group-hover:text-gray-700 transition-colors duration-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Home;