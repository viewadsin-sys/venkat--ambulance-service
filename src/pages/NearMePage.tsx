import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, Clock, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';
import { NearMePageData, nearMePages } from '../data/nearMePages';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';
import { EnquiryForm } from '../components/EnquiryForm';
import { setPageMeta } from '../utils/seo';

interface NearMePageProps {
  page: NearMePageData;
}

export const NearMePage: React.FC<NearMePageProps> = ({ page }) => {
  useEffect(() => {
    setPageMeta(page.seoTitle, page.metaDescription);
    window.scrollTo(0, 0);
  }, [page]);

  const otherPages = nearMePages.filter((item) => item.slug !== page.slug);
  const waText = `Hello Venky Ambulance Services, I need an ambulance near me. My location is: `;

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: page.keyword,
          provider: {
            '@type': 'LocalBusiness',
            name: 'Venky Ambulance Services',
            telephone: '+916304935877',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Nellore',
              addressRegion: 'Andhra Pradesh',
              addressCountry: 'IN'
            }
          },
          areaServed: ['Nellore', 'Andhra Pradesh'],
          description: page.metaDescription
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer }
          }))
        })}
      </script>

      {/* HERO */}
      <section className="bg-[#142B49] text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img src={page.image} alt={`${page.keyword} in Nellore`} className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/92 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 bg-[#D92332] text-white px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg">
                <Clock className="w-4 h-4" /> {page.badge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                {page.keyword}
              </h1>
              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">{page.intro}</p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a
                  href="tel:+916304935877"
                  className="inline-flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black text-lg px-8 py-4 rounded-2xl shadow-xl transition"
                >
                  <Phone className="w-5 h-5" /> Call 6304935877
                </a>
                <a
                  href={`https://wa.me/916304935877?text=${encodeURIComponent(waText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition"
                >
                  <MessageSquare className="w-5 h-5" /> WhatsApp Booking
                </a>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 border-t border-gray-700/60 text-sm text-gray-200">
                <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4 text-[#D92332]" /> 24/7 booking assistance</span>
                <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-[#D92332]" /> Nellore &amp; Andhra Pradesh</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <div className="rounded-2xl overflow-hidden mb-5">
                  <img src={page.image} alt={`${page.keyword} vehicle`} className="w-full h-48 object-cover" loading="lazy" />
                </div>
                <h2 className="font-black text-lg text-[#142B49] mb-1">Ambulance Booking Helpline</h2>
                <p className="text-sm text-gray-600 mb-4">
                  Share your pickup point and destination. Our team confirms the nearest available vehicle.
                </p>
                <a
                  href="tel:+916304935877"
                  className="w-full flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black py-4 px-6 rounded-2xl shadow-lg transition"
                >
                  <Phone className="w-5 h-5" /> 6304935877
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHECKLIST */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Before You Call
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#142B49] leading-tight mb-4">
              What to tell us when you call
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Clear details help us confirm the right vehicle faster. Keep this short list ready before you dial
              6304935877.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ul className="space-y-3">
              {page.checklist.map((item) => (
                <li key={item} className="flex items-start gap-3 bg-[#F5F7FA] p-4 rounded-xl border border-gray-200 text-sm sm:text-base text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CONTENT SECTIONS */}
      {page.sections.map((section, index) => (
        <section key={section.heading} className={index % 2 === 0 ? 'py-14 sm:py-20 bg-[#F5F7FA]' : 'py-14 sm:py-20 bg-white'}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-black text-[#142B49] leading-tight mb-4">
              {section.heading}
            </h2>
            {section.paragraphs?.map((text) => (
              <p key={text.slice(0, 40)} className="text-base text-gray-600 leading-relaxed mb-4">
                {text}
              </p>
            ))}
            {section.bullets && (
              <ul className="space-y-2.5 mt-2">
                {section.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-gray-700 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      {/* AREAS */}
      <section className="py-14 sm:py-20 bg-[#142B49] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
            Local Coverage
          </span>
          <h2 className="text-2xl sm:text-3xl font-black mb-4">
            Ambulance Booking Enquiries in Nellore and Nearby
          </h2>
          <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto mb-8">
            We take calls from across Nellore city and nearby towns. Share your exact location so the driver can
            reach you without delay.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Stonehousepet', 'Vedayapalem', 'Magunta Layout', 'Balaji Nagar', 'Podalakur Road', 'Kovur', 'Kavali', 'Gudur', 'Sullurpeta'].map((area) => (
              <span key={area} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-sm font-semibold">
                <MapPin className="w-4 h-4 text-[#D92332]" /> {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        faqs={page.faqs}
        title={`Questions About ${page.keyword}`}
        subtitle="Simple answers for families in Nellore and across Andhra Pradesh."
      />

      {/* ENQUIRY FORM */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>

      {/* RELATED PAGES */}
      <section className="py-14 sm:py-20 bg-[#F5F7FA] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-[#142B49] mb-6 text-center">More Ambulance Searches</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherPages.map((item) => (
              <Link
                key={item.slug}
                to={`/${item.slug}/`}
                className="flex items-center justify-between gap-3 bg-white border border-gray-200 rounded-2xl px-5 py-4 text-sm font-bold text-[#142B49] hover:border-[#D92332] hover:text-[#D92332] transition"
              >
                <span>{item.keyword}</span>
                <ChevronRight className="w-4 h-4 flex-shrink-0" />
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to={`/blog/${page.blogSlug}/`}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#D92332] hover:underline"
            >
              Read the related guide on our blog <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title={`Need an Ambulance Near You in Nellore?`}
        description="Call Venky Ambulance Services at 6304935877 for 24/7 booking assistance. Share your pickup point and destination to check availability."
      />
    </div>
  );
};
