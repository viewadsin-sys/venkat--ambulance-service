import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ServiceItem } from '../data/services';

interface ServiceCardProps {
  service: ServiceItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group">
      <div className="relative h-52 overflow-hidden bg-gray-100">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 bg-[#D92332] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
          24/7 Available
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-extrabold text-[#142B49] mb-2 group-hover:text-[#D92332] transition">
            {service.title}
          </h3>
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
            {service.shortDesc}
          </p>
          <ul className="space-y-2 mb-6">
            {service.features.slice(0, 3).map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-[#16834A] flex-shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
          <Link
            to={`/${service.slug}/`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#142B49] hover:text-[#D92332] transition"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="tel:+916304935877"
            className="inline-flex items-center gap-1.5 bg-[#D92332] hover:bg-[#b51c28] text-white text-xs font-bold px-3.5 py-2 rounded-xl transition shadow"
          >
            <Phone className="w-3.5 h-3.5" /> Call Now
          </a>
        </div>
      </div>
    </div>
  );
};
