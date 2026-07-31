import React, { useState } from 'react';
import { STORE_INFO } from '../data/storeData';
import { MapPin, Phone, Mail, Clock, Navigation, Send, CheckCircle2 } from 'lucide-react';

interface ContactLocationProps {
  onShowToast: (title: string, message: string) => void;
}

export const ContactLocation: React.FC<ContactLocationProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    phoneOrEmail: '',
    subject: 'General Product Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phoneOrEmail || !formData.message) return;

    setSubmitted(true);
    onShowToast('Message Sent Successfully!', 'Thank you! Our store staff will get back to you within 2-4 hours.');
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phoneOrEmail: '', subject: 'General Product Inquiry', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-[#D97706] uppercase tracking-widest bg-[#F5F2EA] px-3 py-1 rounded-full border border-[#E7E0D2] inline-block mb-3">
            Visit Us In Person or Reach Out
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#1C1917]">
            Store Location & Contact Information
          </h2>
          <p className="text-[#78716C] text-sm sm:text-base mt-2">
            We are conveniently located at Agarawu Junction, Lagos Island, Nigeria. Stop by today or send us a quick question!
          </p>
        </div>

        {/* Content Layout: Contact Cards + Map & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Address, Hours & Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Store Location Card */}
            <div className="bg-[#1C1917] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 border border-[#292524]">
              
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider bg-[#292524] px-2.5 py-1 rounded border border-[#44403C]">
                  Bi-Idhnillah Stores Main Branch
                </span>
                <h3 className="font-serif font-bold text-2xl text-white">
                  {STORE_INFO.name}
                </h3>
              </div>

              <div className="space-y-4 text-sm text-[#E7E0D2]">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#292524] text-[#F59E0B] shrink-0 border border-[#44403C]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-white block">Physical Store Address:</span>
                    <span>{STORE_INFO.address}</span>
                    <span className="block text-[#A8A29E] text-xs">{STORE_INFO.cityStateZip}</span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#292524] text-[#F59E0B] shrink-0 border border-[#44403C]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-white block">Customer Support & Orders:</span>
                    <a href={`tel:${STORE_INFO.phone}`} className="hover:text-[#F59E0B] font-semibold transition-colors">
                      {STORE_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#292524] text-[#F59E0B] shrink-0 border border-[#44403C]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-white block">Direct Email:</span>
                    <a href={`mailto:${STORE_INFO.email}`} className="hover:text-[#F59E0B] transition-colors">
                      {STORE_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3 pt-2 border-t border-[#292524]">
                  <div className="p-2.5 rounded-xl bg-[#292524] text-[#F59E0B] shrink-0 border border-[#44403C]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 text-xs">
                    <span className="font-bold text-white block text-sm">Store Operating Hours:</span>
                    <p>{STORE_INFO.hours.weekday}</p>
                    <p>{STORE_INFO.hours.saturday}</p>
                    <p>{STORE_INFO.hours.sunday}</p>
                  </div>
                </div>

              </div>

              {/* Action Links */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${STORE_INFO.phone}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#D97706] hover:bg-[#F59E0B] text-white font-bold text-xs py-3 px-4 rounded-xl transition-all shadow-md"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Store Desk</span>
                </a>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(STORE_INFO.address + ' ' + STORE_INFO.cityStateZip)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#292524] hover:bg-[#44403C] text-white font-medium text-xs py-3 px-4 rounded-xl border border-[#44403C] transition-all"
                >
                  <Navigation className="w-4 h-4 text-[#F59E0B]" />
                  <span>Get Directions</span>
                </a>
              </div>

            </div>

          </div>

          {/* Right Column: Embedded Map + Direct Inquiry Form */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Embedded Google Map */}
            <div className="rounded-3xl overflow-hidden border border-[#E7E0D2] shadow-md h-72 relative bg-[#F5F2EA]">
              <iframe
                title="Bi-Idhnillah Stores Location Map"
                src={STORE_INFO.googleMapEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Quick Contact Form */}
            <div className="bg-[#F5F2EA] rounded-3xl p-6 sm:p-8 border border-[#E7E0D2] shadow-xs">
              
              <div className="mb-6">
                <h3 className="font-serif font-bold text-xl text-[#1C1917]">
                  Send a Message to Our Store Team
                </h3>
                <p className="text-xs text-[#78716C] mt-1">
                  Have questions about stock, specific sizes, bulk orders, or local delivery status?
                </p>
              </div>

              {submitted ? (
                <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-6 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-[#047857] mx-auto" />
                  <h4 className="font-bold text-[#065F46] text-base">Message Sent Successfully!</h4>
                  <p className="text-xs text-[#047857] max-w-sm mx-auto">
                    We have received your message and will respond promptly. Thank you for choosing Bi-Idhnillah Stores.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-[#1C1917] block mb-1">
                        Your Full Name:
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Fatima Bello"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white border border-[#E7E0D2] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                        id="contact-form-name"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-[#1C1917] block mb-1">
                        Phone Number or Email:
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. +2347057039001 or email"
                        value={formData.phoneOrEmail}
                        onChange={(e) => setFormData({ ...formData, phoneOrEmail: e.target.value })}
                        className="w-full bg-white border border-[#E7E0D2] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                        id="contact-form-contact"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#1C1917] block mb-1">
                      Inquiry Category:
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-white border border-[#E7E0D2] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      id="contact-form-subject"
                    >
                      <option value="General Product Inquiry">General Product Inquiry</option>
                      <option value="Sock / Underwear Size Assistance">Sock / Underwear Size Assistance</option>
                      <option value="Stationery & School Supply Orders">Stationery & School Supply Orders</option>
                      <option value="Local Home Delivery Request">Local Home Delivery Request</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#1C1917] block mb-1">
                      Your Message or Order Notes:
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Let us know what you need help with..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white border border-[#E7E0D2] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                      id="contact-form-message"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#1C1917] hover:bg-[#292524] text-white font-bold text-xs py-3 px-6 rounded-xl shadow-md transition-all"
                    id="contact-form-submit"
                  >
                    <Send className="w-4 h-4 text-[#F59E0B]" />
                    <span>Send Message to Bi-Idhnillah Stores</span>
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
