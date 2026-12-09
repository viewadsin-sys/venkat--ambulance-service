import React, { useState, useEffect } from 'react';
import { Shield, Phone, MessageSquare, Calendar, MapPin, User, CheckCircle2, RefreshCw } from 'lucide-react';

interface EnquiryRecord {
  id?: string;
  name: string;
  phone: string;
  service: string;
  pickup: string;
  destination: string;
  date: string;
  message: string;
  createdAt: string;
}

export const AdminEnquiries: React.FC = () => {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchEnquiries = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/enquiries');
      if (res.ok) {
        const data = await res.json();
        setEnquiries(data);
      } else {
        setError('Failed to fetch enquiries from server.');
      }
    } catch {
      setError('Error connecting to backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = "Admin Enquiries Dashboard | Venkat Ambulance Service";
    fetchEnquiries();
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">

      <section className="bg-[#142B49] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block mb-1">
              Management Portal
            </span>
            <h1 className="text-3xl font-black">Customer Enquiry Dashboard</h1>
          </div>
          <button
            onClick={fetchEnquiries}
            className="inline-flex items-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-4 py-2.5 rounded-xl transition shadow"
          >
            <RefreshCw className="w-4 h-4" /> Refresh Enquiries
          </button>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm">
            <p className="text-gray-500 font-medium">Loading enquiries...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-[#D92332] p-6 rounded-2xl text-center">
            <p className="font-bold">{error}</p>
            <p className="text-xs mt-1 text-gray-600">Ensure the backend server is running and active.</p>
          </div>
        ) : enquiries.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-sm p-16 text-center space-y-4">
            <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#142B49]">No Enquiries Yet</h3>
            <p className="text-sm text-gray-600 max-w-md mx-auto">
              When customers submit the website enquiry form, their details will appear here instantly.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {enquiries.map((enq, index) => (
              <div key={enq.id || index} className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 sm:p-8 flex flex-col lg:flex-row justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-red-100 text-[#D92332] text-xs font-black px-3 py-1 rounded-full uppercase">
                      {enq.service}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(enq.createdAt || Date.now()).toLocaleString()}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-[#142B49] flex items-center gap-2">
                    <User className="w-5 h-5 text-gray-400" />
                    {enq.name}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600 pt-2">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#D92332]" />
                      <a href={`tel:${enq.phone}`} className="font-bold text-[#142B49] hover:underline">
                        {enq.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span><strong>Pickup:</strong> {enq.pickup}</span>
                    </div>
                    {enq.destination && (
                      <div className="flex items-center gap-2 sm:col-span-2">
                        <MapPin className="w-4 h-4 text-green-600" />
                        <span><strong>Destination:</strong> {enq.destination}</span>
                      </div>
                    )}
                  </div>

                  {enq.message && (
                    <div className="bg-gray-50 p-3.5 rounded-xl text-xs text-gray-700 italic border border-gray-100">
                      "{enq.message}"
                    </div>
                  )}
                </div>

                <div className="flex lg:flex-col items-center justify-center gap-3 border-t lg:border-t-0 lg:border-l border-gray-100 pt-4 lg:pt-0 lg:pl-8">
                  <a
                    href={`tel:${enq.phone}`}
                    className="w-full flex items-center justify-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold py-2.5 px-6 rounded-xl text-xs shadow transition"
                  >
                    <Phone className="w-4 h-4" /> Call Customer
                  </a>
                  <a
                    href={`https://wa.me/91${enq.phone}?text=Hello%20${encodeURIComponent(enq.name)},%20regarding%20your%20ambulance%20enquiry%20with%20Venkat%20Ambulance%20Service:`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-2.5 px-6 rounded-xl text-xs shadow transition"
                  >
                    <MessageSquare className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
