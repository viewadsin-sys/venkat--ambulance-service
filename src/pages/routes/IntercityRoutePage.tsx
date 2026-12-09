import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { intercityRoutesData } from '../../data/intercityRoutes';
import { IntercityRouteTemplate } from './IntercityRouteTemplate';

const findRoute = (pathname: string) => {
  const cleanPath = pathname.replace(/^\/+|\/+$/g, '');
  const exact = intercityRoutesData.find(r => r.urlSlug === cleanPath);
  if (exact) return exact;

  // Fallback: /ambulance-from-<from>-to-<to>/ for routes generated on the fly.
  const match = /^ambulance-from-(.+)-to-(.+)$/.exec(cleanPath);
  if (!match) return undefined;
  const [, from, to] = match;
  return intercityRoutesData.find(
    r => r.fromCity.toLowerCase() === from && r.toCity.toLowerCase() === to
  );
};

export const IntercityRoutePage: React.FC = () => {
  const location = useLocation();
  const [route, setRoute] = useState(() => findRoute(location.pathname));

  useEffect(() => {
    setRoute(findRoute(location.pathname));
    window.scrollTo(0, 0);
  }, [location.pathname]);

  if (!route) {
    const isRouteUrl = location.pathname.includes('ambulance-from-');
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 bg-[#F5F7FA]">
        <h1 className="text-3xl font-black text-[#142B49] mb-4">
          {isRouteUrl ? 'Route Not Found' : 'Page Not Found'}
        </h1>
        <p className="text-gray-600 mb-6 max-w-xl">
          {isRouteUrl
            ? 'This intercity ambulance route page is not available. Call 6304935877 and we will confirm whether we can arrange transport on your route.'
            : 'The page you are looking for does not exist. Use the links below to find ambulance services in Nellore and across Andhra Pradesh.'}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="bg-[#142B49] text-white font-bold px-6 py-3 rounded-xl">
            Go to Home
          </Link>
          <Link to="/ambulance-service-locations/" className="bg-[#D92332] text-white font-bold px-6 py-3 rounded-xl">
            View All Locations
          </Link>
        </div>
      </div>
    );
  }

  return <IntercityRouteTemplate route={route} />;
};
