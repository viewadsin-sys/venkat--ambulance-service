import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, Menu, X, ChevronDown, Ambulance, ShieldAlert, Clock, MapPin } from 'lucide-react';
import { servicesData } from '../data/services';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#142B49] text-white shadow-md border-b border-gray-800 font-['Figtree',sans-serif]">
      {/* Top emergency bar */}
      <div className="bg-[#D92332] text-white text-xs sm:text-sm h-[42px] px-4 sm:px-6 lg:px-8 font-medium flex justify-between items-center">
        <div className="flex items-center gap-2 truncate">
          <ShieldAlert className="w-4 h-4 animate-pulse flex-shrink-0" />
          <span className="truncate">24/7 Emergency Ambulance & Freezer Box Booking Assistance in Nellore & Andhra Pradesh</span>
        </div>
        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          <span className="text-xs text-white/90 font-medium">24/7 Helpline:</span>
          <a 
            href="tel:+916304935877" 
            className="inline-flex items-center gap-1.5 bg-white text-[#D92332] px-3 py-0.5 rounded-full font-bold text-xs hover:bg-gray-100 transition shadow-sm"
          >
            <Phone className="w-3.5 h-3.5" /> 6304935877
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[100px] lg:h-[110px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#D92332] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition">
              <Ambulance className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <span className="text-lg sm:text-xl font-black tracking-tight block leading-tight">
                VENKY <span className="text-[#D92332]">AMBULANCE</span>
              </span>
              <span className="text-[11px] text-gray-300 font-semibold tracking-wider uppercase block">
                Nellore • Andhra Pradesh
              </span>
            </div>
          </Link>

          {/* Center Navigation Links (Desktop Single Line) */}
          <nav className="hidden xl:flex items-center gap-5 whitespace-nowrap">
            <Link to="/" className="text-sm font-semibold hover:text-[#D92332] transition py-2">
              Home
            </Link>
            <Link to="/about-us/" className="text-sm font-semibold hover:text-[#D92332] transition py-2">
              About Us
            </Link>

            {/* Services Dropdown */}
            <div 
              className="relative py-2"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <Link 
                to="/ambulance-services/" 
                className="flex items-center gap-1 text-sm font-semibold hover:text-[#D92332] transition py-2"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
              </Link>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-white text-[#182230] rounded-2xl shadow-xl py-3 border border-gray-100 z-50 animate-in fade-in slide-in-from-top-2 duration-200 mt-1">
                  <Link 
                    to="/ambulance-services/"
                    className="block px-4 py-2.5 text-sm font-bold text-[#142B49] hover:bg-gray-50 border-b border-gray-100"
                  >
                    All Ambulance Services
                  </Link>
                  {servicesData.map((service) => (
                    <Link
                      key={service.id}
                      to={`/${service.slug}/`}
                      className="block px-4 py-2 text-sm font-medium hover:bg-red-50 hover:text-[#D92332] transition"
                    >
                      • {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/freezer-box-services-nellore/" className="text-sm font-semibold hover:text-[#D92332] transition py-2">
              Freezer Box
            </Link>

            <Link to="/ambulance-service-locations/" className="text-sm font-semibold hover:text-[#D92332] transition py-2 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#D92332]" /> Locations
            </Link>

            <Link to="/gallery/" className="text-sm font-semibold hover:text-[#D92332] transition py-2">
              Gallery
            </Link>

            <Link to="/blog/" className="text-sm font-semibold hover:text-[#D92332] transition py-2">
              Blog
            </Link>

            <Link to="/contact-us/" className="text-sm font-semibold hover:text-[#D92332] transition py-2">
              Contact Us
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden xl:flex items-center gap-3 flex-shrink-0">
            <a
              href="https://wa.me/916304935877?text=Hello%20Venky%20Ambulance%20Services,%20I%20need%20booking%20assistance."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#16834A] hover:bg-[#126b3b] text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition transform hover:scale-105"
            >
              <MessageSquare className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href="tel:+916304935877"
              className="flex items-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition transform hover:scale-105 animate-pulse"
            >
              <Phone className="w-4 h-4" /> 6304935877
            </a>
          </div>

          {/* Mobile / Tablet menu buttons */}
          <div className="flex items-center gap-2 xl:hidden">
            <a
              href="tel:+916304935877"
              className="bg-[#D92332] text-white p-2 rounded-xl flex items-center justify-center shadow"
              aria-label="Call Ambulance"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2 focus:outline-none bg-white/10 rounded-xl"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#142B49] border-t border-gray-800 px-4 py-6 space-y-3 shadow-2xl animate-in slide-in-from-top duration-300">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
          >
            Home
          </Link>
          <Link
            to="/about-us/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
          >
            About Us
          </Link>
          <Link
            to="/ambulance-services/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-semibold text-[#D92332] bg-red-500/10"
          >
            All Ambulance Services
          </Link>
          <div className="pl-4 space-y-1.5 py-2 border-y border-gray-800">
            {servicesData.map((service) => (
              <Link
                key={service.id}
                to={`/${service.slug}/`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-xs text-gray-300 hover:text-white"
              >
                • {service.title}
              </Link>
            ))}
          </div>
          <Link
            to="/freezer-box-services-nellore/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
          >
            Freezer Box
          </Link>
          <Link
            to="/ambulance-service-locations/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition flex items-center gap-2"
          >
            <MapPin className="w-4 h-4 text-[#D92332]" /> Ambulance Service Locations
          </Link>
          <Link
            to="/gallery/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
          >
            Gallery
          </Link>
          <Link
            to="/blog/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
          >
            Blog
          </Link>
          <Link
            to="/contact-us/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
          >
            Contact Us
          </Link>
          <div className="pt-3 flex flex-col sm:flex-row gap-2.5">
            <a
              href="https://wa.me/916304935877?text=Hello%20Venky%20Ambulance%20Services,%20I%20need%20booking%20assistance."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#16834A] hover:bg-[#126b3b] text-white py-3 px-4 rounded-xl text-sm font-bold shadow"
            >
              <MessageSquare className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href="tel:+916304935877"
              className="flex items-center justify-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white py-3 px-4 rounded-xl text-sm font-bold shadow"
            >
              <Phone className="w-4 h-4" /> Call 6304935877
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
