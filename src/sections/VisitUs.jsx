import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Instagram,
  MessageCircle,
  Send,
  CheckCircle2,
  Navigation,
} from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';
import RevealHeading from '../components/RevealHeading';

export default function VisitUs() {
  const prefersReduced = useReducedMotion();
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    service: 'Dine-in',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappEnquiryUrl = getWhatsAppUrl(
    `Hi Delhi Heart Cafe! Name: ${formState.name || 'Guest'}, Service: ${
      formState.service
    }. ${formState.message || 'I have an enquiry.'}`
  );

  return (
    <section
      id="visit"
      className="relative bg-cream text-charcoal jaali-pattern-light py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-maroon mb-3">
            <span className="w-6 h-[2px] bg-fire" />
            <span>Visit Us &amp; Contact</span>
          </div>
          <RevealHeading
            as="h2"
            lines={['Find Us in the Heart', 'of Krishna Nagar.']}
            className="font-display text-3xl sm:text-5xl font-bold leading-[1.1] text-charcoal"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Address, Hours, Contacts, Google Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-peach/70 border border-maroon/12 space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-charcoal text-turmeric flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-charcoal">
                    Café Address
                  </h3>
                  <p className="mt-1 text-sm text-charcoal/80 leading-relaxed">
                    {siteConfig.address.line1}, {siteConfig.address.line2},{' '}
                    {siteConfig.address.cityStatePin}
                  </p>
                  <a
                    href={siteConfig.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-xs font-semibold uppercase tracking-wider text-maroon hover:text-fire transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-4 pt-5 border-t border-charcoal/10">
                <span className="w-10 h-10 rounded-xl bg-charcoal text-turmeric flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div className="w-full">
                  <h3 className="font-display text-lg font-bold text-charcoal">
                    Opening Hours
                  </h3>
                  <ul className="mt-1.5 space-y-1 text-sm text-charcoal/80">
                    {siteConfig.hours.map((row) => (
                      <li
                        key={row.days}
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <span className="font-medium">{row.days}</span>
                        <span className="text-charcoal/70">{row.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Phone, Email, Instagram */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-charcoal/10">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-cream hover:bg-cream/80 border border-charcoal/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-fire shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-wider text-charcoal/55">
                      Phone (Placeholder)
                    </span>
                    <span className="block text-sm font-semibold text-charcoal truncate">
                      {siteConfig.contact.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="sm:col-span-2 flex items-center gap-3 p-3 rounded-2xl bg-cream hover:bg-cream/80 border border-charcoal/10 transition-colors"
                >
                  <Mail className="w-4 h-4 text-fire shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-wider text-charcoal/55">
                      Email (Placeholder)
                    </span>
                    <span className="block text-sm font-semibold text-charcoal break-all">
                      {siteConfig.contact.email}
                    </span>
                  </div>
                </a>

                <a
                  href={siteConfig.links.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-cream hover:bg-cream/80 border border-charcoal/10 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-maroon shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-wider text-charcoal/55">
                      Instagram (Placeholder)
                    </span>
                    <span className="block text-sm font-semibold text-charcoal truncate">
                      {siteConfig.links.instagramHandle}
                    </span>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-charcoal text-cream hover:bg-maroon transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-turmeric shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-wider text-cream/65">
                      Quick Chat
                    </span>
                    <span className="block text-sm font-semibold truncate">
                      WhatsApp Us
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-3xl overflow-hidden border border-charcoal/12 shadow-md bg-peach aspect-[16/10]">
              <iframe
                title="Delhi Heart Cafe Location Map — H 27, Bhagat Singh Rd, Chander Nagar, Krishna Nagar, Delhi 110051"
                src={siteConfig.address.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* Right: Order / Table Enquiry Form */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 p-7 sm:p-10 rounded-3xl bg-charcoal text-cream shadow-[0_24px_60px_rgba(20,16,14,0.18)] flex flex-col justify-between"
          >
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-turmeric font-semibold">
                Order &amp; Group Enquiry
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-cream">
                Craving a Hot Batch? Drop Us a Note.
              </h3>
              <p className="mt-2 text-sm text-cream/70">
                Planning a group dine-in, kerbside pickup, or bulk momo platter?
                Send us your details below.
              </p>

              {submitted ? (
                <div className="mt-8 p-6 rounded-2xl bg-charcoal-light border border-turmeric/35 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-turmeric mx-auto" />
                  <h4 className="font-display text-xl font-bold text-cream">
                    Enquiry Received!
                  </h4>
                  <p className="text-sm text-cream/75">
                    Thanks, {formState.name || 'friend'}. For instant
                    confirmation, you can also send this directly on WhatsApp.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <a
                      href={whatsappEnquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-fire hover:bg-fire-dark text-cream text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({
                          name: '',
                          phone: '',
                          service: 'Dine-in',
                          message: '',
                        });
                      }}
                      className="px-5 py-2.5 rounded-full border border-cream/25 text-cream/80 hover:text-cream text-sm"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="block text-xs uppercase tracking-wider text-cream/70 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="enq-name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-charcoal-light border border-cream/15 text-cream placeholder:text-cream/35 text-sm focus:border-fire focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enq-phone"
                        className="block text-xs uppercase tracking-wider text-cream/70 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="enq-phone"
                        name="phone"
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-charcoal-light border border-cream/15 text-cream placeholder:text-cream/35 text-sm focus:border-fire focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enq-service"
                        className="block text-xs uppercase tracking-wider text-cream/70 mb-1.5"
                      >
                        Service Type
                      </label>
                      <select
                        id="enq-service"
                        name="service"
                        value={formState.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-charcoal-light border border-cream/15 text-cream text-sm focus:border-fire focus:outline-none"
                      >
                        <option value="Dine-in">Dine-in</option>
                        <option value="Kerbside Pickup">Kerbside Pickup</option>
                        <option value="Delivery">Home Delivery</option>
                        <option value="Bulk / Party Order">
                          Bulk / Party Order
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-message"
                      className="block text-xs uppercase tracking-wider text-cream/70 mb-1.5"
                    >
                      Order Details or Message
                    </label>
                    <textarea
                      id="enq-message"
                      name="message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Tell us what you'd like to order, number of guests, or preferred pickup time..."
                      className="w-full px-4 py-3 rounded-xl bg-charcoal-light border border-cream/15 text-cream placeholder:text-cream/35 text-sm focus:border-fire focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-fire hover:bg-fire-dark text-cream font-semibold text-sm sm:text-base shadow-[0_12px_30px_rgba(242,107,29,0.3)] transition-all hover:-translate-y-0.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Enquiry</span>
                  </button>
                </form>
              )}
            </div>

            <p className="mt-6 text-[11px] text-cream/45">
              This prototype form confirms locally and prepares a ready-to-send
              WhatsApp message. Connect to your backend or form handler anytime.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
