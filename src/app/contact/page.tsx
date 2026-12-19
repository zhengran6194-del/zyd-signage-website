'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import { siteConfig } from '@/config/site';
import {
  buildWhatsAppUrl,
  pushGenerateLead,
  submitInquiry,
  type InquiryPayload,
} from '@/lib/inquiry';
import Image from 'next/image';
import InquiryNextSteps from '@/components/InquiryNextSteps';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import ProductInterestField, { productInterests, ProductInterestSelect } from '@/components/ProductInterestField';
import { pushContactIntent } from '@/lib/contact-intent';

/**
 * Page-level structured data. The contact page described itself only through
 * the site-wide Organization and WebSite nodes, so the page itself had no type
 * for a search engine or an assistant to read: this gives it one, with the
 * breadcrumb trail and the organisation it belongs to.
 */
const contactPageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: `${siteConfig.url}/contact` },
      ],
    },
    {
      '@type': 'ContactPage',
      '@id': `${siteConfig.url}/contact#contactpage`,
      url: `${siteConfig.url}/contact`,
      name: 'Contact Sales Support',
      inLanguage: 'en',
      isPartOf: { '@id': `${siteConfig.url}/#website` },
      about: { '@id': `${siteConfig.url}/#organization` },
    },
  ],
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    details: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitMessageType, setSubmitMessageType] = useState<'success' | 'error'>('success');
  const [leadReceived, setLeadReceived] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<InquiryPayload | null>(null);
  const [failedInquiry, setFailedInquiry] = useState<InquiryPayload | null>(null);

  // Anti-abuse fields are populated after mount so server and client markup match.
  const inquiryFormRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);
  const formStartTrackedRef = useRef(false);

  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setFailedInquiry(null);
    if (submitMessageType === 'error') setSubmitMessage('');
  };

  const handleInquiryFocus = (e: React.FocusEvent<HTMLFormElement>) => {
    if (formStartTrackedRef.current) return;
    const target = e.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) return;
    if (target instanceof HTMLInputElement && target.type === 'hidden') return;

    formStartTrackedRef.current = true;
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
    const productKey = String(new FormData(e.currentTarget).get('productInterest') ?? '');
    pushContactIntent('form_start', productKey);
  };

  const validateForm = () => {
    const fullName = formData.fullName.trim();
    const email = formData.email.trim();
    const company = formData.company.trim();
    const details = formData.details.trim();

    if (!fullName || !details) {
      setSubmitMessageType('error');
      setSubmitMessage('Please enter your full name and project details before submitting.');
      return null;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubmitMessageType('error');
      setSubmitMessage('Please enter a valid email address.');
      return null;
    }

    const productKey = String(inquiryFormRef.current ? new FormData(inquiryFormRef.current).get('productInterest') ?? '' : '');
    const productName = Object.hasOwn(productInterests, productKey)
      ? productInterests[productKey as keyof typeof productInterests]
      : '';
    return { fullName, email, company, details: productName ? 'Product: ' + productName + '\n\n' + details : details };
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validated = validateForm();
    if (!validated) return;

    setIsSubmitting(true);
    setFailedInquiry(null);
    setLeadReceived(false);
    setSubmitMessageType('success');
    setSubmitMessage('Sending your inquiry...');

    const response = await submitInquiry({
      ...validated,
      source: 'contact_page',
      companyWebsite: honeypotRef.current?.value ?? '',
      formStartedAt: Number(startedAtRef.current?.value || 0),
    });

    if (!response.ok) {
      setFailedInquiry(validated);
      setSubmitMessageType('error');
      setSubmitMessage(response.message);
      setIsSubmitting(false);
      return;
    }

    // The conversion event is pushed only after the server confirmed the inquiry was stored.
    pushGenerateLead(response, 'contact_page');
    setLastSubmitted(validated);
    setLeadReceived(true);
    setSubmitMessageType('success');
    setSubmitMessage(response.message + ' Our team will reply by email within 8 hours to confirm your requirements and any missing details. Design and quotation timing will be agreed after reviewing your information.');
    setFormData({ fullName: '', email: '', company: '', details: '' });
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
    formStartTrackedRef.current = false;
    setIsSubmitting(false);
  };

  const handleEmailSubmit = () => {
    const validated = validateForm();
    if (!validated) return;

    pushContactIntent('email');

    const { fullName, email, company, details } = validated;
    const subject = 'Project Inquiry from ZYD Website';
    const body = `Name: ${fullName}\nEmail: ${email || 'N/A'}\nCompany: ${company || 'N/A'}\nDetails: ${details}`;
    const mailtoUrl = `mailto:${siteConfig.salesEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  const handleDirectWhatsApp = () => {
    pushContactIntent('whatsapp');
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hi Aaron, I would like to chat about a signage project.")}`;
    window.open(url, '_blank');
  };

  const handleFactoryLocation = () => {
    pushContactIntent('whatsapp');
    const message = "Hi Aaron, I would like to discuss a signage project and learn more about your factory.";
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      <JsonLd data={contactPageJsonLd} />
      <main id="main" className="bg-slate-100 min-h-screen pt-10 lg:pt-16 pb-32">
        <div className="container">
          {/* Header Section */}
          <section className="text-center mb-8 lg:mb-12 reveal visible">
            <div className="eyebrow text-blue-600 font-black tracking-[0.3em] uppercase mb-4 text-sm">Get in Touch</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Request a Sign Quote</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">
              Tell us what you need. We’ll email you within 8 hours to confirm details for your quote or free mockup.
            </p>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Contact Form */}
            <div className="bg-white min-w-0 p-6 sm:p-10 lg:p-16 rounded-[2rem] sm:rounded-[4rem] shadow-2xl border border-slate-100 reveal visible">
              <h2 className="text-2xl font-black mb-3 uppercase tracking-tight">Project Inquiry</h2>
              <details className="mb-6">
                <summary className="cursor-pointer py-2 text-sm font-bold text-blue-800">What happens after I submit?</summary>
                <InquiryNextSteps />
              </details>
              <form ref={inquiryFormRef} className="space-y-8" onSubmit={handleSubmit} onFocusCapture={handleInquiryFocus}>
                <Suspense fallback={<ProductInterestSelect />}><ProductInterestField /></Suspense>
                {/* Anti-abuse fields. Kept off-screen and untabbable, never shown to visitors. */}
                <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                  <label htmlFor="contact-company-website">Company website</label>
                  <input ref={honeypotRef} id="contact-company-website" type="text" name="companyWebsite" tabIndex={-1} autoComplete="off" />
                </div>
                <input ref={startedAtRef} type="hidden" name="formStartedAt" defaultValue="" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label htmlFor="full-name" className="text-sm font-black uppercase tracking-widest text-slate-600 pl-2">Full Name</label>
                    <input 
                      id="full-name"
                      autoComplete="name"
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your full name" 
                      aria-label="Full name for your signage project inquiry"
                      className="w-full px-4 sm:px-8 py-4 sm:py-5 rounded-2xl sm:rounded-3xl bg-slate-50 border-none focus:ring-4 focus:ring-blue-600 font-bold transition-all" 
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="email-address" className="text-sm font-black uppercase tracking-widest text-slate-600 pl-2">Email Address</label>
                    <input 
                      id="email-address"
                      autoComplete="email"
                      type="email" required 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com" 
                      aria-label="Email address for your signage project inquiry"
                      className="w-full px-4 sm:px-8 py-4 sm:py-5 rounded-2xl sm:rounded-3xl bg-slate-50 border-none focus:ring-4 focus:ring-blue-600 font-bold transition-all" 
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label htmlFor="company-name" className="text-sm font-black uppercase tracking-widest text-slate-600 pl-2">Company Name (optional)</label>
                  <input 
                    id="company-name"
                    autoComplete="organization"
                    type="text" 
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                     placeholder="Your company name" 
                     aria-label="Company name for your signage project inquiry"
                     className="w-full px-4 sm:px-8 py-4 sm:py-5 rounded-2xl sm:rounded-3xl bg-slate-50 border-none focus:ring-4 focus:ring-blue-600 font-bold transition-all" 
                   />
                </div>
                <div className="space-y-3">
                  <label htmlFor="project-details" className="text-sm font-black uppercase tracking-widest text-slate-600 pl-2">Project Details</label>
                  <p id="project-details-help" className="text-sm leading-relaxed text-slate-600 pl-2">
                    Tell us the sign type, approximate size, quantity and delivery country. Not sure about sizes or materials? Share what you know and we’ll help confirm the details.
                  </p>
                  <textarea 
                    id="project-details"
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    rows={5} 
                     placeholder="Example: 1 illuminated reception logo, about 120 cm wide, for delivery to France. Please advise on materials."
                     aria-describedby="project-details-help"
                     aria-label="Project details for your signage inquiry"
                     className="w-full px-4 sm:px-8 py-4 sm:py-5 rounded-2xl sm:rounded-3xl bg-slate-50 border-none focus:ring-4 focus:ring-blue-600 font-bold transition-all resize-y min-h-40"
                     required
                  ></textarea>
                </div>
                <button type="submit" disabled={isSubmitting} className="button button-green-base w-full py-8 text-white font-black text-2xl rounded-full transition-all disabled:cursor-not-allowed disabled:opacity-70">
                  {isSubmitting ? 'SENDING...' : 'SUBMIT INQUIRY'}
                </button>
                {submitMessage && (
                  <p role="status" aria-live="polite" className={`text-center text-sm font-bold ${submitMessageType === 'error' ? 'text-red-600' : 'text-emerald-600'}`}>
                    {submitMessage}
                  </p>
                )}
                {failedInquiry && submitMessageType === 'error' && (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 space-y-3">
                    <p className="text-sm leading-relaxed text-slate-700">
                      Your details are still in the form. You can retry, or open WhatsApp with the details from your last attempt ready to send.
                    </p>
                    <a
                      href={buildWhatsAppUrl(failedInquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => pushContactIntent('whatsapp')}
                      className="flex min-h-12 items-center justify-center rounded-xl bg-emerald-700 px-4 py-3 text-center font-bold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                    >
                      Continue on WhatsApp
                    </a>
                  </div>
                )}
                {leadReceived && lastSubmitted && (
                  <a
                    href={buildWhatsAppUrl(lastSubmitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center text-sm font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-all"
                  >
                    Need a faster reply? Send this inquiry on WhatsApp
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleEmailSubmit}
                  className="w-full text-sm font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-all"
                >
                  Prefer email? Send this inquiry by email
                </button>
              </form>
            </div>

            {/* Contact Info & Factory Guidance */}
            <div className="min-w-0 space-y-12 reveal visible">
              {/* Direct Contact Card */}
              <div className="bg-slate-950 min-w-0 p-6 sm:p-12 rounded-[2rem] sm:rounded-[4rem] text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
                <h3 className="text-3xl font-black mb-8 italic text-blue-400 uppercase tracking-tighter">Direct Communication</h3>
                <div className="space-y-10">
                  <div className="flex items-start gap-3 sm:gap-6 [&>div:last-child]:min-w-0 [&>div:last-child]:break-words">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                    </div>
                    <div>
                      <div className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Email Sales</div>
                      <a href={`mailto:${siteConfig.salesEmail}`} className="text-base sm:text-xl break-all font-bold hover:text-blue-400 transition-all">{siteConfig.salesEmail}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-6 [&>div:last-child]:min-w-0 [&>div:last-child]:break-words">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 24 24"><path d="M19.1 4.9A9.9 9.9 0 0 0 3.6 16.8L2.2 22l5.4-1.4A10 10 0 1 0 19.1 4.9Zm-7.1 15a8 8 0 0 1-4-1.1l-.3-.2-3.2.8.9-3.1-.2-.3a8 8 0 1 1 6.8 3.9Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1-1.4-.7-2.4-1.3-3.3-2.9-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.8.8 2.5.8 3.4.7 1-.1 1.4-.7 1.6-1.3.2-.6.2-1.1.1-1.2-.2-.2-.4-.2-.6-.3Z"/></svg>
                    </div>
                    <div>
                      <div className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-1">WhatsApp Chat</div>
                      <button onClick={handleDirectWhatsApp} className="text-base sm:text-xl break-words font-bold hover:text-green-400 transition-all">+{siteConfig.whatsappNumber} ({siteConfig.contactPerson})</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Factory Info Card */}
              <div className="bg-white min-w-0 p-6 sm:p-12 rounded-[2rem] sm:rounded-[4rem] border border-slate-100 shadow-xl">
                <h3 className="text-3xl font-black mb-8 uppercase tracking-tight">Factory Location</h3>
                <div className="space-y-8">
                  <div className="flex items-start gap-3 sm:gap-6 [&>div:last-child]:min-w-0 [&>div:last-child]:break-words">
                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    </div>
                    <div>
                      <div className="text-xs font-black uppercase tracking-[0.3em] text-slate-600 mb-1">Address</div>
                      <p className="text-lg font-bold text-slate-900 leading-relaxed">
                        Dalian, Liaoning, China
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleFactoryLocation}
                    className="rounded-[2.5rem] overflow-hidden bg-slate-100 h-64 relative group block w-full text-left"
                    aria-label="Contact us on WhatsApp about the factory location"
                  >
                    <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-all">
                      <span className="text-white font-black text-sm uppercase tracking-widest bg-slate-950/80 px-6 py-3 rounded-full">Chat on WhatsApp</span>
                    </div>
                    <Image src="/assets/images/factory-overview.jpg" alt="Factory Overview" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <section className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:p-8" aria-labelledby="contact-supply-scope"><h2 id="contact-supply-scope" className="text-xl font-black text-slate-950 mb-3">Planning, fabrication, packing and delivery</h2><p className="text-slate-700 leading-relaxed">We can plan and design your signage, manufacture it and arrange packing and transport. EXW, FOB, CIF and DDP options are quoted for your destination or port. On-site installation is not included.</p><Link href="/packaging-shipping" className="inline-block mt-4 font-bold text-blue-700 underline underline-offset-4">View packing photos and delivery scope</Link></section>

          <section className="mt-24 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 items-start">
            <div className="reveal visible">
              <div className="eyebrow text-blue-600 font-black tracking-[0.3em] uppercase mb-4 text-sm">Before You Write</div>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 uppercase tracking-tighter">What to send for a quotation</h2>
              <p className="text-slate-600 leading-relaxed font-medium mb-6">
                A signage quotation is built from the project, not from a product name, so the fastest route to a comparable price is a brief that states what is already fixed. A supplier can then price the same scope instead of guessing, and the open questions stay visible as open questions.
              </p>
              <p className="text-slate-600 leading-relaxed font-medium mb-6">
                Send whatever exists today. Rough dimensions, a photograph of the wall or the ground, and a logo file are enough to start: the drawing set is developed with you during the technical consultation, and the free 3D mockup is produced before fabrication so the intended appearance can be reviewed first.
              </p>
              <p className="text-slate-600 leading-relaxed font-medium">
                Minimum order is 1 set and typical production lead time is 7–15 days from the point the artwork and the drawings are agreed, so an incomplete brief delays the start of production rather than the quotation. The <Link href="/faq" className="font-black text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">FAQ</Link> answers the questions that arrive most often, and the <Link href="/guides" className="font-black text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">guides</Link> cover material, illumination and procurement decisions in more detail.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-[3rem] p-10 lg:p-12 shadow-sm reveal visible">
              <h3 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-tight">Project brief checklist</h3>
              <ul className="space-y-4 text-slate-600 font-medium text-sm leading-relaxed">
                {[
                  'Artwork or logo file, with brand colour references',
                  'Sign type, or the site and message if the type is still undecided',
                  'Approximate overall dimensions, letter heights and quantity',
                  'Indoor or outdoor placement, and the mounting surface',
                  'Illumination preference: front-lit, halo-lit, non-illuminated, or undecided',
                  'Material and finish direction, if one has been specified',
                  'Photographs of the site and any access constraints',
                  'Site city and country, delivery destination, and target timing',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-slate-500 text-sm leading-relaxed font-medium mt-8">
                Unknown items are useful too: mark them for clarification and they are answered in the technical review rather than filled in with an assumption.
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
