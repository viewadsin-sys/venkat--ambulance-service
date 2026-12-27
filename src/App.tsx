import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { MobileBookingBar } from './components/MobileBookingBar';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { AmbulanceServices } from './pages/AmbulanceServices';
import { Contact } from './pages/Contact';
import { Gallery } from './pages/Gallery';
import { BlogList } from './pages/BlogList';
import { BlogPost } from './pages/BlogPost';
import { OmniAmbulance } from './pages/OmniAmbulance';
import { EecoAmbulance } from './pages/EecoAmbulance';
import { ForceTempoAmbulance } from './pages/ForceTempoAmbulance';
import { FreezerBoxAmbulance } from './pages/FreezerBoxAmbulance';
import { FreezerBoxServices } from './pages/FreezerBoxServices';
import { Locations } from './pages/Locations';
import { AmbulanceAndhraPradesh } from './pages/AmbulanceAndhraPradesh';
import { CityAmbulance } from './pages/CityAmbulance';
import { citiesData } from './data/cities';
import { nearMePages } from './data/nearMePages';
import { NearMePage } from './pages/NearMePage';
import { IntercityRoutePage } from './pages/routes/IntercityRoutePage';

/** Gallery strip below the page content on every page, except the gallery page itself. */
const GalleryStrip: React.FC = () => {
  const { pathname } = useLocation();
  return /^\/gallery\/?$/.test(pathname) ? null : <GallerySection />;
};

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us/" element={<AboutUs />} />
            <Route path="/ambulance-services/" element={<AmbulanceServices />} />
            <Route path="/contact-us/" element={<Contact />} />
            <Route path="/gallery/" element={<Gallery />} />
            <Route path="/blog/" element={<BlogList />} />
            <Route path="/blog/:slug/" element={<BlogPost />} />
            
            {/* Dedicated Service Landing Pages */}
            <Route path="/omni-ambulance-service-nellore/" element={<OmniAmbulance />} />
            <Route path="/eeco-ambulance-service-nellore/" element={<EecoAmbulance />} />
            <Route path="/force-tempo-ambulance-service-nellore/" element={<ForceTempoAmbulance />} />
            <Route path="/freezer-box-ambulance-service-nellore/" element={<FreezerBoxAmbulance />} />
            <Route path="/freezer-box-services-nellore/" element={<FreezerBoxServices />} />

            {/* Locations Directory, City Pages & Intercity Route Pages */}
            <Route path="/ambulance-service-locations/" element={<Locations />} />
            <Route path="/ambulance-service-andhra-pradesh/" element={<AmbulanceAndhraPradesh />} />
            {citiesData.map((city) => (
              <Route
                key={city.slug}
                path={`/ambulance-service-in-${city.slug}/`}
                element={<CityAmbulance city={city} />}
              />
            ))}
            {/* "Near me" search landing pages */}
            {nearMePages.map((page) => (
              <Route
                key={page.slug}
                path={`/${page.slug}/`}
                element={<NearMePage page={page} />}
              />
            ))}
            {/* Intercity route pages use single-segment URLs (/ambulance-from-nellore-to-tirupati/),
                so they must be matched by a catch-all: React Router only allows :params and *
                to occupy a whole path segment. */}
            <Route path="*" element={<IntercityRoutePage />} />

          </Routes>
        </main>
        <GalleryStrip />
        <Footer />
        <MobileBookingBar />
        <FloatingWhatsApp />
      </div>
    </Router>
  );
}
