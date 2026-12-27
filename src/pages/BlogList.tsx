import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { blogListMeta, blogPosts, formatBlogDate } from '../data/blogs';
import { CTASection } from '../components/CTASection';
import { setPageMeta } from '../utils/seo';

export const BlogList: React.FC = () => {
  useEffect(() => {
    setPageMeta(blogListMeta.metaTitle, blogListMeta.metaDescription);
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      <section className="bg-[#142B49] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-3">
            <BookOpen className="w-4 h-4 inline-block mr-1 -mt-0.5" /> Health Guides
          </span>
          <h1 className="text-3xl sm:text-5xl font-black mb-4">{blogListMeta.heading}</h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {blogListMeta.intro}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-lg transition overflow-hidden"
              >
                <Link to={`/blog/${post.slug}/`} className="block">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="w-full h-48 object-cover"
                  />
                </Link>
                <div className="flex flex-col flex-grow p-6">
                <div className="flex items-center gap-3 text-xs font-semibold mb-3">
                  <span className="bg-red-50 text-[#D92332] px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {post.tag}
                  </span>
                  <span className="text-gray-500 inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {post.readMinutes} min read
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-[#142B49] leading-snug mb-3">
                  <Link to={`/blog/${post.slug}/`} className="hover:text-[#D92332] transition">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-grow">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-500">{formatBlogDate(post.date)}</span>
                  <Link
                    to={`/blog/${post.slug}/`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#D92332] hover:underline"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F5F7FA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-[#142B49] mb-3">
            Need an Ambulance in Nellore Now?
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Call or message our team with your pickup and destination details. We give 24/7
            booking assistance in Nellore and across Andhra Pradesh.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/ambulance-services/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#142B49] hover:bg-[#0f2138] text-white font-bold px-7 py-3.5 rounded-xl shadow-lg transition"
            >
              View Ambulance Services
            </Link>
            <Link
              to="/contact-us/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-7 py-3.5 rounded-xl shadow-lg transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Need an Ambulance Now?"
        description="Venky Ambulance Services gives 24/7 booking assistance in Nellore and across Andhra Pradesh."
      />
    </div>
  );
};
