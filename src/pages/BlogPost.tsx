import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { blogPosts, formatBlogDate, getBlogBySlug } from '../data/blogs';
import { CTASection } from '../components/CTASection';
import { setPageMeta } from '../utils/seo';

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogBySlug(slug) : undefined;

  useEffect(() => {
    if (post) {
      setPageMeta(post.metaTitle, post.metaDescription);
    } else {
      setPageMeta(
        'Blog Post Not Found | Venky Ambulance Services Nellore',
        'This blog post was not found. Read the ambulance service guides for Nellore on the Venky Ambulance Services blog.'
      );
    }
    window.scrollTo(0, 0);
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
        <section className="bg-[#142B49] text-white py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl sm:text-4xl font-black mb-4">Blog post not found</h1>
            <p className="text-gray-300 mb-8">
              The page you asked for is not here. Read all our guides on the blog page.
            </p>
            <Link
              to="/blog/"
              className="inline-flex items-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-7 py-3.5 rounded-xl shadow-lg transition"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const otherPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      <section className="bg-[#142B49] text-white pt-10 pb-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-300 hover:text-white transition mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> All Blogs
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold mb-4">
            <span className="bg-[#D92332] text-white px-3 py-1 rounded-full uppercase tracking-wider">
              {post.tag}
            </span>
            <span className="text-gray-300 inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {formatBlogDate(post.date)}
            </span>
            <span className="text-gray-300 inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {post.readMinutes} min read
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black leading-tight mb-4">{post.title}</h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{post.excerpt}</p>
        </div>
      </section>

      <article className="py-12 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <img
            src={post.image}
            alt={post.imageAlt}
            className="w-full h-56 sm:h-96 object-cover rounded-2xl mb-8"
          />
          {post.blocks.map((block, index) => {
            if (block.type === 'h3') {
              return (
                <h2 key={index} className="text-xl sm:text-2xl font-black text-[#142B49] mt-9 mb-3">
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'ul') {
              return (
                <ul key={index} className="list-disc pl-6 space-y-2 mb-5 text-gray-700 leading-relaxed">
                  {block.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              );
            }
            if (block.type === 'ol') {
              return (
                <ol key={index} className="list-decimal pl-6 space-y-2 mb-5 text-gray-700 leading-relaxed">
                  {block.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ol>
              );
            }
            if (block.type === 'p') {
              return (
                <p key={index} className="text-gray-700 leading-relaxed mb-5">
                  {block.text}
                </p>
              );
            }
            return null;
          })}

          <div className="mt-10 p-6 rounded-2xl bg-[#F5F7FA] border border-gray-200">
            <h2 className="text-lg font-black text-[#142B49] mb-2">
              Need an ambulance in Nellore now?
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Call Venky Ambulance Services for 24/7 booking assistance in Nellore and across
              Andhra Pradesh.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+916304935877"
                className="inline-flex items-center justify-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-6 py-3 rounded-xl shadow transition"
              >
                Call 6304935877
              </a>
              <Link
                to="/contact-us/"
                className="inline-flex items-center justify-center gap-2 bg-[#142B49] hover:bg-[#0f2138] text-white font-bold px-6 py-3 rounded-xl shadow transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </article>

      {otherPosts.length > 0 && (
        <section className="py-14 bg-[#F5F7FA]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-[#142B49] mb-6 text-center">More Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherPosts.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}/`}
                  className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md transition"
                >
                  <span className="text-xs font-bold text-[#D92332] uppercase tracking-wider block mb-2">
                    {item.tag}
                  </span>
                  <span className="text-base font-bold text-[#142B49] leading-snug block">
                    {item.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </div>
  );
};
