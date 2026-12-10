import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, ShieldCheck, Clock, MapPin, CheckCircle2, Ambulance, ArrowRight, Sparkles } from 'lucide-react';
import { generalFaqs } from '../data/faqs';
import { intercityRoutesData } from '../data/intercityRoutes';
import { HeroSlider } from '../components/HeroSlider';
import { EnquiryForm } from '../components/EnquiryForm';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';

const homeServices = [
  {
    title: 'Omni Ambulance Service',
    desc: 'Looking for Omni Ambulance Service in Nellore? Contact us for enquiries about patient transportation using an Omni ambulance. Share your pickup and destination details to check availability.',
    cta: 'Explore Omni Ambulance',
    to: '/omni-ambulance-service-nellore/',
    icon: Ambulance
  },
  {
    title: 'Eeco Ambulance Service',
    desc: 'Enquire about Eeco Ambulance transportation for local or outstation patient shifting. Our team can help you check whether this vehicle option is suitable and available for your journey.',
    cta: 'Explore Eeco Ambulance',
    to: '/eeco-ambulance-service-nellore/',
    icon: Ambulance
  },
  {
    title: 'Force Tempo Ambulance Service',
    desc: 'For transportation requirements where a larger vehicle may be needed, enquire about our Force Tempo Ambulance service. Contact us with your journey details to discuss availability.',
    cta: 'Explore Force Tempo Ambulance',
    to: '/force-tempo-ambulance-service-nellore/',
    icon: Ambulance
  },
  {
    title: 'Freezer Box Ambulance Service',
    desc: 'For dignified transportation of deceased persons, contact us to enquire about Freezer Box Ambulance service availability and arrangements.',
    cta: 'Explore Freezer Box Ambulance',
    to: '/freezer-box-ambulance-service-nellore/',
    icon: Sparkles
  },
  {
    title: 'Freezer Box Services',
    desc: 'Contact Venky Ambulance Services for enquiries about freezer box services in Nellore. Share your requirements and location so our team can explain the available arrangements.',
    cta: 'Explore Freezer Box Services',
    to: '/freezer-box-services-nellore/',
    icon: Sparkles
  }
];

const whyChooseUs = [
  {
    title: '24/7 Booking Assistance',
    desc: 'Contact our team at any time to enquire about ambulance transportation and booking arrangements.',
    icon: Clock,
    color: 'bg-[#D92332]'
  },
  {
    title: 'Multiple Vehicle Options',
    desc: 'Explore Omni, Eeco and Force Tempo ambulance options based on your transportation requirements and availability.',
    icon: Ambulance,
    color: 'bg-[#142B49]'
  },
  {
    title: 'Freezer Box Service Enquiries',
    desc: 'Get assistance with Freezer Box Ambulance and other freezer box service requirements.',
    icon: Sparkles,
    color: 'bg-[#16834A]'
  },
  {
    title: 'Nellore-Based Service',
    desc: 'Contact our team for ambulance transportation enquiries originating from Nellore and nearby areas.',
    icon: MapPin,
    color: 'bg-blue-600'
  },
  {
    title: 'Outstation Transportation Enquiries',
    desc: 'Discuss your pickup and destination details for journeys within Andhra Pradesh and other locations, subject to service availability.',
    icon: ShieldCheck,
    color: 'bg-amber-600'
  },
  {
    title: 'Direct Communication',
    desc: 'Speak with our team by phone or WhatsApp for availability checks, booking details and coordination.',
    icon: Phone,
    color: 'bg-purple-600'
  }
];

const bookingSteps = [
  { step: '01', title: 'Contact Our Team', desc: 'Call 6304935877 or send your enquiry through WhatsApp.' },
  { step: '02', title: 'Select Your Service', desc: 'Tell us whether you need an Omni, Eeco, Force Tempo or Freezer Box Ambulance service.' },
  { step: '03', title: 'Share Journey Details', desc: 'Provide the pickup address, destination and preferred date or urgency.' },
  { step: '04', title: 'Check Availability & Charges', desc: 'Our team will communicate the available options and applicable service charges.' },
  { step: '05', title: 'Confirm Your Booking', desc: 'Once the details are discussed and confirmed, the transportation arrangements can be coordinated.' }
];

const popularRoutes = intercityRoutesData.filter((route) => route.fromCity === 'Nellore');

export const Home: React.FC = () => {
  useEffect(() => {
    document.title = "Venky Ambulance Services Nellore | 24/7 Ambulance & Freezer Box";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Looking for ambulance service in Nellore? Venky Ambulance Services offers 24/7 Omni, Eeco, Force Tempo Ambulance and Freezer Box Services across Andhra Pradesh. Call 6304935877.');
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      {/* SECTION 1 – HERO SLIDER */}
      <HeroSlider />

      {/* SECTION 2 – EMERGENCY ASSISTANCE BANNER */}
      <section className="bg-[#D92332] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-white/80 font-bold text-xs uppercase tracking-wider block">
                Need Ambulance Assistance?
              </span>
              <h2 className="text-2xl sm:text-3xl font-black leading-tight">
                Get in Touch with Our Team
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-3xl">
                For urgent patient transportation or freezer box service enquiries, call our team directly. Share your pickup location, destination and service requirements so we can check availability and guide you through the booking process.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <a
                href="tel:+916304935877"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#D92332] font-black px-6 py-3.5 rounded-xl shadow-lg hover:bg-gray-100 transition"
              >
                <Phone className="w-5 h-5" /> Call 6304935877
              </a>
              <a
                href="https://wa.me/916304935877?text=Hello%20Venky%20Ambulance%20Services,%20I%20need%20assistance."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#142B49] text-white font-bold px-6 py-3.5 rounded-xl shadow-lg hover:bg-[#1a385d] transition"
              >
                <MessageSquare className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – ABOUT */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                About Venky Ambulance Services
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
                Ambulance Transportation Support You Can Contact with Confidence
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Venky Ambulance Services is based in Nellore and provides ambulance transportation and freezer box service assistance for local and outstation requirements.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                We offer different vehicle options, including Omni Ambulance, Eeco Ambulance and Force Tempo Ambulance, along with Freezer Box Ambulance services. Our team helps customers understand the available options, communicate their transportation requirements and coordinate bookings.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                Whether you need transportation within Nellore or are enquiring about an outstation journey, contact us to discuss your requirements and check availability.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  '24/7 Enquiry & Booking Assistance',
                  'Multiple Vehicle Options',
                  'Local and Outstation Enquiries',
                  'Direct Phone & WhatsApp Support'
                ].map((highlight) => (
                  <div key={highlight} className="flex items-start gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-[#142B49]">{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/about-us/"
                  className="inline-flex items-center gap-2 bg-[#142B49] hover:bg-[#1a385d] text-white font-bold px-6 py-3.5 rounded-xl transition shadow-lg"
                >
                  <span>Know More About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/gallery/venky-ambulance-omni-and-force-tempo-nellore.jpeg"
                  alt="Omni and Force Tempo ambulances parked in Nellore"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#142B49] text-white p-6 rounded-3xl shadow-xl max-w-xs hidden sm:block border border-gray-700">
                <div className="text-2xl font-black text-[#D92332] mb-1">6304935877</div>
                <p className="text-xs text-gray-300">Call anytime to enquire about booking and transportation assistance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – AMBULANCE SERVICES */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Ambulance &amp; Freezer Box Services in Nellore
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Explore our available transportation service categories. Contact our team to confirm vehicle availability and suitability for your requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {homeServices.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-red-50 text-[#D92332] flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#142B49] mb-3">{service.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">{service.desc}</p>
                </div>
                <a
                  href={service.to}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#142B49] hover:text-[#D92332] transition"
                >
                  <span>{service.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 – WHY CHOOSE US */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Why Venky Ambulance Services?
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Responsive Assistance When It Matters
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              We understand that arranging ambulance transportation can be stressful. Our focus is to make the enquiry and booking process straightforward, with clear communication and assistance at every step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
                <div className={`w-14 h-14 rounded-2xl ${item.color} text-white flex items-center justify-center font-bold mb-6 shadow-lg`}>
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-[#142B49] mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 – SERVICE COVERAGE */}
      <section className="py-16 sm:py-24 bg-[#142B49] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Our Service Locations
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                Ambulance Transportation from Nellore to Major Cities
              </h2>
              <p className="text-base text-gray-300 leading-relaxed">
                Venky Ambulance Services is based in Nellore and accepts enquiries for local and outstation ambulance transportation requirements.
              </p>
              <p className="text-base text-gray-300 leading-relaxed">
                If you need transportation from Nellore to another city, or from another location to Nellore, contact our team with your journey details. Service availability will be confirmed based on the pickup location, destination and vehicle requirements.
              </p>
              <div className="pt-2">
                <Link
                  to="/ambulance-service-locations/"
                  className="inline-flex items-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-6 py-3.5 rounded-xl transition shadow-lg"
                >
                  <span>Explore All Service Locations</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white/10 border border-white/20 p-8 rounded-3xl backdrop-blur-md">
              <h3 className="text-2xl font-bold mb-6 text-white">Popular Route Enquiries</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {popularRoutes.map((route) => (
                  <Link
                    key={route.urlSlug}
                    to={`/${route.urlSlug}/`}
                    className="flex items-center gap-3 bg-white/5 p-3.5 rounded-xl border border-white/10 hover:bg-white/10 transition"
                  >
                    <MapPin className="w-4 h-4 text-[#D92332] flex-shrink-0" />
                    <span className="text-sm font-semibold text-gray-200">{route.fromCity} to {route.toCity}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 – BOOKING PROCESS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Simple Booking Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              How to Arrange Ambulance Transportation
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Our booking process is simple. Contact us and share the details needed to check availability and coordinate your transportation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {bookingSteps.map((item) => (
              <div key={item.step} className="bg-gray-50 p-6 rounded-3xl border border-gray-100 flex flex-col justify-between relative">
                <div>
                  <span className="text-4xl font-black text-[#D92332]/30 block mb-3">{item.step}</span>
                  <h3 className="text-lg font-bold text-[#142B49] mb-2">{item.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 – FREEZER BOX SERVICES */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Dignified Transportation Support
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#142B49]">
                Freezer Box Ambulance &amp; Freezer Box Service Enquiries
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Venky Ambulance Services provides enquiries and booking assistance for Freezer Box Ambulance transportation and related freezer box service requirements in Nellore.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                We understand the importance of respectful and dignified arrangements during difficult times. Contact our team, explain your requirement and share your location to discuss the available service options.
              </p>

              <div>
                <h3 className="text-sm font-bold text-[#142B49] mb-3 uppercase tracking-wider">Service Categories</h3>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/freezer-box-ambulance-service-nellore/"
                    className="inline-flex items-center gap-2 bg-gray-50 border border-gray-200 text-[#142B49] font-semibold px-4 py-2.5 rounded-xl text-sm hover:border-[#D92332] transition"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#16834A]" /> Freezer Box Ambulance Service
                  </Link>
                  <Link
                    to="/freezer-box-services-nellore/"
                    className="inline-flex items-center gap-2 bg-gray-50 border border-gray-200 text-[#142B49] font-semibold px-4 py-2.5 rounded-xl text-sm hover:border-[#D92332] transition"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#16834A]" /> Freezer Box Service Enquiries
                  </Link>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#enquiry-form-section"
                  className="bg-[#142B49] hover:bg-[#1a385d] text-white font-bold px-6 py-3 rounded-xl text-sm transition shadow"
                >
                  Enquire Now
                </a>
                <a
                  href="tel:+916304935877"
                  className="bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-6 py-3 rounded-xl text-sm transition shadow inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" /> Call 6304935877
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/gallery/ambulance-interior-rear-doors-open-nellore.jpeg"
                alt="Ambulance interior with stretcher"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 – ENQUIRY FORM */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>

      {/* SECTION 10 – FAQ */}
      <FAQSection
        faqs={generalFaqs}
        title="Frequently Asked Questions About Our Services"
      />

      {/* SECTION 11 – FINAL CTA */}
      <CTASection
        title="Need Ambulance or Freezer Box Service Assistance?"
        description="For ambulance transportation and freezer box service enquiries in Nellore, contact Venky Ambulance Services. Share your requirements with our team to check availability and coordinate the next steps."
      />
    </div>
  );
};
