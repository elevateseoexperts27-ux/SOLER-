import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { companyData, services } from '../data';

interface ContactProps {
  selectedService: string;
}

export default function Contact({ selectedService }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Sync selected service if changed from tabs
  useEffect(() => {
    if (selectedService) {
      setFormData(prev => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear errors as user typing
    if (formErrors[name]) {
      setFormErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Please enter your full name.';
    if (!formData.phone.trim()) {
      errors.phone = 'Please enter your contact phone number.';
    } else if (!/^[0-9+\s-]{10,20}$/.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.service) {
      errors.service = 'Please select a service interest.';
    }
    return errors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury API response / network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Reset form save for service config
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        message: ''
      });
    }, 1800);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-brand-charcoal overflow-hidden">
      {/* Decorative Gold Rings & Glowing Grid background */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <div className="absolute bottom-[5%] right-[-10%] w-[35rem] h-[35rem] rounded-full border border-brand-gold/20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.3em] text-brand-gold mb-3.5 inline-block">
            TAKE CONTROL OF YOUR COSTS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-white mb-6">
            Get Your Bespoke Solar Assessment
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto mb-6" />
          <p className="text-base sm:text-lg text-gray-300 font-serif">
            Request an in-person diagnostic roof survey and financial payback modeling. No obligation. Direct, elite customer service.
          </p>
        </div>

        {/* Contact Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
          
          {/* Left Column: Form Section */}
          <div className="lg:col-span-7">
            <div className="bg-brand-gray-light p-6 sm:p-10 rounded-3xl border border-brand-gray-muted/50 shadow-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div>
                        <label htmlFor="name" className="block text-xs font-sans font-bold uppercase tracking-wider text-brand-gold mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g., Malik Jahangir"
                          className={`w-full bg-brand-charcoal border text-white rounded-xl py-3.5 px-4 font-sans text-sm focus:outline-none focus:border-brand-gold transition-colors ${
                            formErrors.name ? 'border-red-500/60' : 'border-brand-gray-muted/80'
                          }`}
                        />
                        {formErrors.name && (
                          <span className="text-xs text-red-400 font-sans mt-1.5 block">{formErrors.name}</span>
                        )}
                      </div>

                      {/* Phone input */}
                      <div>
                        <label htmlFor="phone" className="block text-xs font-sans font-bold uppercase tracking-wider text-brand-gold mb-2">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g., 0308 6325954"
                          className={`w-full bg-brand-charcoal border text-white rounded-xl py-3.5 px-4 font-sans text-sm focus:outline-none focus:border-brand-gold transition-colors ${
                            formErrors.phone ? 'border-red-500/60' : 'border-brand-gray-muted/80'
                          }`}
                        />
                        {formErrors.phone && (
                          <span className="text-xs text-red-400 font-sans mt-1.5 block">{formErrors.phone}</span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Email input */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-sans font-bold uppercase tracking-wider text-brand-gold mb-2">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g., info@aesolution.pk"
                          className={`w-full bg-brand-charcoal border text-white rounded-xl py-3.5 px-4 font-sans text-sm focus:outline-none focus:border-brand-gold transition-colors ${
                            formErrors.email ? 'border-red-500/60' : 'border-brand-gray-muted/80'
                          }`}
                        />
                        {formErrors.email && (
                          <span className="text-xs text-red-400 font-sans mt-1.5 block">{formErrors.email}</span>
                        )}
                      </div>

                      {/* Service Dropdown */}
                      <div>
                        <label htmlFor="service" className="block text-xs font-sans font-bold uppercase tracking-wider text-brand-gold mb-2">
                          Service Interest *
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className={`w-full bg-brand-charcoal border text-white rounded-xl py-3.5 px-4 font-sans text-sm focus:outline-none focus:border-brand-gold transition-all ${
                            formErrors.service ? 'border-red-500/60' : 'border-brand-gray-muted/80'
                          }`}
                        >
                          <option value="">-- Choose Setup Interest --</option>
                          {services.map(s => (
                            <option key={s.id} value={s.title}>{s.title}</option>
                          ))}
                        </select>
                        {formErrors.service && (
                          <span className="text-xs text-red-400 font-sans mt-1.5 block">{formErrors.service}</span>
                        )}
                      </div>
                    </div>

                    {/* Message input */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-sans font-bold uppercase tracking-wider text-brand-gold mb-2">
                        Specific Requirements (Optional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="e.g., I live in a triple-story villa and want custom elevation, or need billing history audited..."
                        className="w-full bg-brand-charcoal border border-brand-gray-muted/80 text-white rounded-xl py-3.5 px-4 font-sans text-sm focus:outline-none focus:border-brand-gold transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2.5 bg-brand-gold disabled:bg-brand-gold/60 hover:bg-brand-gold-dark text-brand-charcoal font-sans font-bold py-4 rounded-xl transition-all duration-300 shadow-xl cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-brand-charcoal border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send size={15} />
                          <span>Submit Quote Request</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12 flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-gold/15 border-2 border-brand-gold flex items-center justify-center text-brand-gold mb-6 shadow-xl animate-pulse">
                      <CheckCircle2 size={32} className="stroke-[2.5]" />
                    </div>
                    <span className="text-xs uppercase font-sans font-bold text-brand-gold tracking-[0.25em] mb-2">
                      Inquiry Logged Successfully
                    </span>
                    <h3 className="text-3xl font-sans font-black text-white mb-4">
                      Thank You, Consultant Contacted!
                    </h3>
                    <p className="text-base sm:text-lg text-gray-300 font-serif max-w-lg mb-8 leading-relaxed">
                      Our Lead Solar Engineer will review your interest and dial you back in <strong className="text-brand-gold font-sans font-bold">under 2 hours</strong>.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md">
                      <button
                        onClick={() => setSubmitSuccess(false)}
                        className="w-full font-sans text-xs sm:text-sm font-semibold text-gray-400 hover:text-white border border-brand-gray-muted/60 py-3 rounded-lg hover:border-brand-gold transition-all duration-300"
                      >
                        Submit Another Inquiry
                      </button>
                      <a
                        href={companyData.whatsappUrl}
                        target="_blank"
                        rel="noreferrer referrer"
                        className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-sans text-xs sm:text-sm font-bold py-3 px-5 rounded-lg transition-all duration-300 shadow-lg shadow-[#25D366]/10"
                      >
                        <MessageSquare size={14} className="fill-white shrink-0" />
                        <span>Instant WhatsApp Chat</span>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Address, Phones, Schedule and maps iframe */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-brand-gray-light/60 border border-brand-gray-muted/40 rounded-3xl p-6 sm:p-8 space-y-6">
              <h3 className="text-xl sm:text-2xl font-sans font-extrabold text-white">
                Our Executive Hub
              </h3>
              
              <div className="w-12 h-[1px] bg-brand-gold" />

              <div className="space-y-5">
                {/* Physical Location */}
                <div className="flex items-start gap-4">
                  <span className="w-9 h-9 rounded-lg bg-brand-charcoal flex items-center justify-center text-brand-gold border border-brand-gold/15 shrink-0">
                    <MapPin size={15} />
                  </span>
                  <div>
                    <span className="block text-xs font-sans uppercase font-bold text-brand-gold">Headquarters</span>
                    <span className="text-sm sm:text-base font-serif text-gray-300">{companyData.address}</span>
                  </div>
                </div>

                {/* Instant Dial Phone numbers */}
                <div className="flex items-start gap-4">
                  <span className="w-9 h-9 rounded-lg bg-brand-charcoal flex items-center justify-center text-brand-gold border border-brand-gold/15 shrink-0">
                    <Phone size={15} />
                  </span>
                  <div>
                    <span className="block text-xs font-sans uppercase font-bold text-brand-gold">Direct Hotlines</span>
                    <a
                      href={`tel:${companyData.phone.replace(/\s+/g, '')}`}
                      className="block text-base sm:text-lg font-sans font-extrabold text-white tracking-wide hover:text-brand-gold transition-colors duration-200"
                    >
                      {companyData.phone}
                    </a>
                    <span className="text-xs font-serif text-gray-400">Available 24/7 on single call</span>
                  </div>
                </div>

                {/* Support details */}
                <div className="flex items-start gap-4">
                  <span className="w-9 h-9 rounded-lg bg-brand-charcoal flex items-center justify-center text-brand-gold border border-brand-gold/15 shrink-0">
                    <Clock size={15} />
                  </span>
                  <div>
                    <span className="block text-xs font-sans uppercase font-bold text-brand-gold">Core Work Hours</span>
                    <span className="block text-sm sm:text-base font-serif text-gray-300">Mon - Sat: 09:00 AM - 07:00 PM</span>
                    <span className="text-xs font-serif text-gray-400">Emergency support & site audits operate 24/7</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google maps frame */}
            <div className="rounded-3xl overflow-hidden border border-brand-gold/15 shadow-2xl h-[280px] bg-brand-gray-light relative">
              <iframe
                src={companyData.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${companyData.name} Google Map`}
                className="filter invert-[90%] hue-rotate-[180deg]"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
