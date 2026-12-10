import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, ArrowRight } from 'lucide-react';
import { galleryPreviewImages } from '../data/gallery';

/**
 * Photo strip shown on every page above the footer.
 * The full set of photos lives on /gallery/.
 */
export const GallerySection: React.FC = () => {
  return (
    <section className="py-14 sm:py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 mb-2">
              <Camera className="w-4 h-4" /> Gallery
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
              Our Ambulances in Pictures
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
              Omni, Eeco and Force Tempo ambulances of Venky Ambulance Services in Nellore, with
              the stretcher area inside each vehicle.
            </p>
          </div>
          <Link
            to="/gallery/"
            className="inline-flex items-center gap-2 text-[#D92332] font-bold text-sm hover:underline flex-shrink-0"
          >
            View all photos <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {galleryPreviewImages.map((image) => (
            <Link
              key={image.id}
              to="/gallery/"
              className="group block rounded-xl overflow-hidden aspect-square bg-gray-100 shadow-sm hover:shadow-lg transition"
              aria-label={`View gallery photo: ${image.caption}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
