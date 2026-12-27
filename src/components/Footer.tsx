import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, Clock, Ambulance } from 'lucide-react';
import { servicesData } from '../data/services';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#142B49] text-gray-300 pt-16 pb-24 lg:pb-16 border-t border-gray-800 font-['Figtree',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#D92332] flex items-center justify-center text-white">
                <Ambulance className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                VENKY <span className="text-[#D92332]">AMBULANCE</span>
              </span>
            </div>
            <p className="text-sm text-gray-300 mb-6 leading-relaxed">
              Venky Ambulance Services is based in Nellore, Andhra Pradesh, offering ambulance transportation and freezer box service enquiries. Contact us for Omni Ambulance, Eeco Ambulance, Force Tempo Ambulance and Freezer Box Ambulance requirements.
            </p>
            <div className="flex items-center gap-2 text-white font-bold text-sm mb-2">
              <Clock className="w-4 h-4 text-[#D92332]" />
              <span>Available 24 Hours / 7 Days</span>
            </div>
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <MapPin className="w-4 h-4 text-[#D92332]" />
              <span>Nellore & Andhra Pradesh</span>
            </div>
          </div>

          {/* Column 2: Ambulance Services */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 uppercase tracking-wider border-b border-gray-700 pb-2">
              Ambulance Services
            </h3>
            <ul className="space-y-2.5">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/${service.slug}/`}
                    className="text-sm hover:text-white hover:translate-x-1 transition inline-block"
                  >
                    • {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/ambulance-services/"
                  className="text-sm text-[#D92332] font-semibold hover:underline inline-block mt-1"
                >
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 uppercase tracking-wider border-b border-gray-700 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/" className="text-sm hover:text-white hover:translate-x-1 transition inline-block">
                  • Home
                </Link>
              </li>
              <li>
                <Link to="/about-us/" className="text-sm hover:text-white hover:translate-x-1 transition inline-block">
                  • About Us
                </Link>
              </li>
              <li>
                <Link to="/ambulance-services/" className="text-sm hover:text-white hover:translate-x-1 transition inline-block">
                  • Ambulance Services
                </Link>
              </li>
              <li>
                <Link to="/freezer-box-services-nellore/" className="text-sm hover:text-white hover:translate-x-1 transition inline-block">
                  • Freezer Box Services
                </Link>
              </li>
              <li>
                <Link to="/ambulance-service-locations/" className="text-sm hover:text-white hover:translate-x-1 transition inline-block">
                  • Service Locations
                </Link>
              </li>
              <li>
                <Link to="/ambulance-service-near-me/" className="text-sm hover:text-white hover:translate-x-1 transition inline-block">
                  • Ambulance Near Me
                </Link>
              </li>
              <li>
                <Link to="/gallery/" className="text-sm hover:text-white hover:translate-x-1 transition inline-block">
                  • Gallery
                </Link>
              </li>
              <li>
                <Link to="/blog/" className="text-sm hover:text-white hover:translate-x-1 transition inline-block">
                  • Blog
                </Link>
              </li>
              <li>
                <Link to="/contact-us/" className="text-sm hover:text-white hover:translate-x-1 transition inline-block">
                  • Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Contact */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 uppercase tracking-wider border-b border-gray-700 pb-2">
              Emergency Contact
            </h3>
            <p className="text-sm text-gray-300 mb-4">
              Need urgent ambulance transportation or freezer box service? Call us immediately.
            </p>
            <div className="space-y-3">
              <a
                href="tel:+916304935877"
                className="flex items-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white p-3 rounded-xl font-bold text-center justify-center transition shadow-lg"
              >
                <Phone className="w-5 h-5" /> Call 6304935877
              </a>
              <a
                href="https://wa.me/916304935877?text=Hello%20Venky%20Ambulance%20Services,%20I%20need%20booking%20assistance."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white p-3 rounded-xl font-bold text-center justify-center transition shadow-lg"
              >
                <MessageSquare className="w-5 h-5" /> WhatsApp Booking
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} Venky Ambulance Services, Nellore, Andhra Pradesh. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/contact-us/" className="hover:text-white transition">Privacy Policy</Link>
            <Link to="/contact-us/" className="hover:text-white transition">Terms of Service</Link>
            <Link to="/contact-us/" className="hover:text-white transition">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
