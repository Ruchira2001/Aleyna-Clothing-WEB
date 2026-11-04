import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ContactPage = () => {
  const { showToast } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      showToast('Message sent to Concierge');
      setFormData({ name: '', email: '', subject: 'general', message: '' });
    }, 1000);
  };

  return (
    <div className="w-full bg-[#fdfbf9] pt-[116px] pb-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-[40px]">
        
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs uppercase font-semibold tracking-widest text-gray-400 block mb-2">
            Client Concierge
          </span>
          <h1 className="text-[34px] sm:text-[48px] font-normal tracking-tight text-gray-950 font-sans uppercase">
            GET IN TOUCH
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
            Our Client Services team is on hand to assist with product inquiries, order updates, size advice, or bespoke appointments.
          </p>
        </div>

        {/* 2-Column Grid: Info & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-6 sm:p-8 border border-gray-200/80 shadow-xs space-y-6">
              <h3 className="text-lg font-medium text-gray-900 border-b border-gray-100 pb-4">
                Atelier Concierge
              </h3>
              
              <div className="flex items-start gap-4 text-sm">
                <Mail className="w-4 h-4 text-gray-400 mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Email Assistance</p>
                  <a href="mailto:concierge@aleyna.com" className="text-gray-600 hover:text-black">
                    concierge@aleyna.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 text-sm">
                <Phone className="w-4 h-4 text-gray-400 mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Telephone / WhatsApp</p>
                  <p className="text-gray-600">+94 11 234 5678</p>
                  <p className="text-xs text-gray-400 mt-0.5">Mon – Sat, 9:00 AM – 6:00 PM IST</p>
                </div>
              </div>

              <div className="flex items-start gap-4 text-sm">
                <MapPin className="w-4 h-4 text-gray-400 mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Flagship Boutique</p>
                  <p className="text-gray-600">42 Ward Place, Cinnamon Gardens, Colombo 07, Sri Lanka</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 border border-gray-200/80 shadow-xs">
            <h3 className="text-lg font-medium text-gray-900 mb-6">
              Send us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase font-medium text-gray-700 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-black transition-colors"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-medium text-gray-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-black transition-colors"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase font-medium text-gray-700 mb-1.5">
                  Subject
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-black transition-colors bg-white cursor-pointer"
                >
                  <option value="general">General Inquiries</option>
                  <option value="order">Order Status & Tracking</option>
                  <option value="sizing">Size & Styling Advice</option>
                  <option value="returns">Returns & Exchanges</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase font-medium text-gray-700 mb-1.5">
                  Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full border border-gray-200 p-3.5 text-sm focus:outline-none focus:border-black transition-colors resize-none"
                  placeholder="How can our concierge team assist you today?"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-3.5 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  'Transmitting...'
                ) : (
                  <>
                    Send Message <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ContactPage;
