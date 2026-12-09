import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Phone, MessageSquare } from 'lucide-react';
import { servicesData } from '../data/services';
import { openWhatsApp, sendEnquiryEmail } from '../utils/enquiry';

export const EnquiryForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Omni Ambulance',
    pickup: '',
    destination: '',
    date: '',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildWhatsAppUrl = (phone = formData.phone) => {
    const text = [
      'Hello Venkat Ambulance Service,',
      '',
      `My Name: ${formData.name.trim() || 'Customer'}`,
      `Phone: ${phone}`,
      `Service: ${formData.service}`,
      `Pickup: ${formData.pickup}`,
      `Destination: ${formData.destination || 'Local'}`,
      `Date: ${formData.date || 'Immediate'}`,
      `Message: ${formData.message || '-'}`
    ].join('\n');
    return `https://wa.me/916304935877?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validate phone number (Indian mobile format e.g. 10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;
    const cleanPhone = formData.phone.replace(/\D/g, '').slice(-10);
    if (!phoneRegex.test(cleanPhone)) {
      setErrorMessage('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (!formData.name.trim() || !formData.pickup.trim()) {
      setErrorMessage('Please fill in your name and pickup location.');
      return;
    }

    setSubmitting(true);

    // Submitting always hands the enquiry over to WhatsApp, pre-filled with the
    // visitor's own number so the team can reply directly.
    const url = buildWhatsAppUrl(cleanPhone);
    setWhatsappUrl(url);

    // WhatsApp first, while the click still counts as a user gesture.
    openWhatsApp(url);

    // Then email a copy of the enquiry to the business inbox. Fire-and-forget:
    // a failed email must never stop the visitor from reaching WhatsApp.
    setEmailStatus('sending');
    void sendEnquiryEmail({
      name: formData.name,
      phone: cleanPhone,
      service: formData.service,
      pickup: formData.pickup,
      destination: formData.destination,
      date: formData.date,
      message: formData.message,
      source: 'Website enquiry form'
    }).then((sent) => setEmailStatus(sent ? 'sent' : 'failed'));

    setSuccessMessage(true);
    setFormData({
      name: '',
      phone: '',
      service: 'Omni Ambulance',
      pickup: '',
      destination: '',
      date: '',
      message: ''
    });
    setSubmitting(false);
  };

  return (
    <div id="enquiry-form-section" className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-10">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
          Get in Touch
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
          Request Ambulance or Freezer Box Service
        </h2>
        <p className="text-sm text-gray-600 mt-2">
          Need ambulance transportation or freezer box service assistance? Send us your requirements using the enquiry form. Our team will contact you to discuss availability and booking details.
        </p>
        <p className="text-xs text-gray-500 mt-3">
          For urgent requirements, please call <a href="tel:+916304935877" className="text-[#D92332] font-bold underline">6304935877</a> directly instead of waiting for a form response.
        </p>
      </div>

      {successMessage ? (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-4">
          <div className="w-16 h-16 bg-[#16834A] text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-[#142B49]">Continue in WhatsApp</h3>
          <p className="text-sm text-gray-700 max-w-md mx-auto">
            WhatsApp has been opened in a new tab with your enquiry filled in. Press <strong>Send</strong> there to deliver it to Venkat Ambulance Service at 6304935877.
          </p>
          {emailStatus !== 'idle' && (
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              {emailStatus === 'sent' && 'A copy of your enquiry has also been emailed to our team.'}
              {emailStatus === 'sending' && 'Sending a copy of your enquiry to our team by email...'}
              {emailStatus === 'failed' &&
                'The emailed copy could not be sent, but your WhatsApp message still reaches our team.'}
            </p>
          )}
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#16834A] text-white font-bold px-6 py-3 rounded-xl shadow hover:bg-[#126b3b] transition"
              >
                <MessageSquare className="w-4 h-4" /> Open WhatsApp Again
              </a>
            )}
            <a
              href="tel:+916304935877"
              className="inline-flex items-center justify-center gap-2 bg-[#D92332] text-white font-bold px-6 py-3 rounded-xl shadow hover:bg-[#b51c28] transition"
            >
              <Phone className="w-4 h-4" /> Call 6304935877 Now
            </a>
            <button
              onClick={() => setSuccessMessage(false)}
              className="inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-800 font-bold px-6 py-3 rounded-xl hover:bg-gray-300 transition"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-[#D92332] px-4 py-3 rounded-xl text-sm flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Full Name <span className="text-[#D92332]">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Mobile Number <span className="text-[#D92332]">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number (e.g. 6304935877)"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Service Required <span className="text-[#D92332]">*</span>
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              >
                {servicesData.map((s) => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
                <option value="Other Enquiry">Other Ambulance / Freezer Box Enquiry</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Preferred Date / Urgency
              </label>
              <input
                type="text"
                name="date"
                value={formData.date}
                onChange={handleChange}
                placeholder="e.g. Immediate / Today / Specific Date"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Pickup Location <span className="text-[#D92332]">*</span>
              </label>
              <input
                type="text"
                name="pickup"
                required
                value={formData.pickup}
                onChange={handleChange}
                placeholder="Hospital / Area / City (e.g. Nellore)"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Destination (Drop Location)
              </label>
              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="Destination Hospital or City"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
              Additional Details / Message
            </label>
            <textarea
              name="message"
              rows={3}
              value={formData.message}
              onChange={handleChange}
              placeholder="Provide any specific patient requirements or additional information..."
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
            ></textarea>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:flex-1 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold py-4 px-8 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 text-base disabled:opacity-50"
            >
              {submitting ? (
                <span>Submitting Enquiry...</span>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Submit Enquiry</span>
                </>
              )}
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 text-base"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Send Enquiry on WhatsApp</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
};
