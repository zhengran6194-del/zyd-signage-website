'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import InquiryNextSteps from '@/components/InquiryNextSteps';
import Link from 'next/link';
import WhatsAppCta from '@/components/WhatsAppCta';
import JsonLd from '@/components/JsonLd';
import FeaturedSignProducts from '@/components/FeaturedSignProducts';
import HomeProjectEvidence from '@/components/HomeProjectEvidence';
import HomeHeroCarouselBackground from '@/components/HomeHeroCarouselBackground';
import HomePackagingCarousel from '@/components/HomePackagingCarousel';
import PylonWeatherScene from '@/components/PylonWeatherScene';
import BrandLogoMarquee from '@/components/BrandLogoMarquee';
import { siteConfig } from '@/config/site';
import { pushContactIntent } from '@/lib/contact-intent';

const englishHomeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${siteConfig.url}/#webpage`,
  url: siteConfig.url,
  name: 'Custom Architectural & Illuminated Signs for Global Projects',
  description: 'Factory-direct custom signage from Dalian, China for global B2B projects, covering wayfinding, architectural and illuminated signage.',
  inLanguage: 'en',
  isPartOf: { '@id': `${siteConfig.url}/#website` },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    ],
  },
};
import {
  buildWhatsAppUrl,
  pushGenerateLead,
  submitInquiry,
  type InquiryPayload,
} from '@/lib/inquiry';

const virtualFactoryTourUrl = 'https://dlzydbs.en.alibaba.com/view/showroom/immersed.htm?model_id=7608030&member_id=284928014&ali_id=2500000111235&vaccount_id=291300719&wx_navbar_transparent=true&_aplus_page_enable=true&model=ailab&model_source=ailab&oss_key=e2c67502-933e-451f-a79c-6e63f1e5ea4f';

export default function Home() {
  const [formData, setFormData] = useState({ fullName: '', email: '', company: '', details: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitMessageType, setSubmitMessageType] = useState<'success' | 'error'>('success');
  const [leadReceived, setLeadReceived] = useState(false);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<InquiryPayload | null>(null);

  // Anti-abuse fields are populated after mount so server and client markup match.
  const honeypotRef = useRef<HTMLInputElement>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);
  const formStartTrackedRef = useRef(false);

  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, observerOptions);
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleInquiryChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (submitMessageType === 'error') setSubmitMessage('');
  };

  const handleInquiryFocus = (e: React.FocusEvent<HTMLFormElement>) => {
    if (formStartTrackedRef.current) return;
    const target = e.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) return;
    if (target instanceof HTMLInputElement && target.type === 'hidden') return;

    formStartTrackedRef.current = true;
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
    pushContactIntent('form_start');
  };

  const validateInquiry = () => {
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
    return { fullName, email, company, details };
  };

  const handleInquirySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    const validated = validateInquiry();
    if (!validated) return;

    setIsSubmitting(true);
    setLeadReceived(false);
    setSubmitMessageType('success');
    setSubmitMessage('Sending your inquiry...');

    const response = await submitInquiry({
      ...validated,
      source: 'home_page',
      companyWebsite: honeypotRef.current?.value ?? '',
      formStartedAt: Number(startedAtRef.current?.value || 0),
    });

    if (!response.ok) {
      setSubmitMessageType('error');
      setSubmitMessage(response.message);
      setIsSubmitting(false);
      return;
    }

    // The conversion event is pushed only after the server confirmed the inquiry was stored.
    pushGenerateLead(response, 'home_page');
    setLastSubmitted(validated);
    setLeadReceived(true);
    setSubmitMessageType('success');
    setSubmitMessage(response.message + ' Our team will reply by email within 8 hours to confirm your requirements and any missing details. Design and quotation timing will be agreed after reviewing your information.');
    setFormData({ fullName: '', email: '', company: '', details: '' });
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
    formStartTrackedRef.current = false;
    setIsSubmitting(false);
  };

  const handleInquiryEmail = () => {
    const validated = validateInquiry();
    if (!validated) return;
    const { fullName, email, company, details } = validated;
    const subject = 'Project Inquiry from ZYD Website';
    const body = `Name: ${fullName}\nEmail: ${email || 'N/A'}\nCompany: ${company || 'N/A'}\nDetails: ${details}`;
    window.location.href = `mailto:${siteConfig.salesEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  // Browsers cannot attach local files to WhatsApp, so drawings get their own entry point
  // instead of a file input whose selection would never leave the page.
  const handleDrawingsWhatsApp = () => {
    const fullName = formData.fullName.trim();
    const details = formData.details.trim();
    const url = fullName && details
      ? buildWhatsAppUrl(
          { fullName, email: formData.email.trim(), company: formData.company.trim(), details },
          'I will attach the design files in this chat.',
        )
      : `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hi Aaron, I'd like to send design files for a signage quotation. I will attach them in this chat.")}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleAdvisorWhatsApp = () => {
    const message = `Hi ${siteConfig.contactPerson}, I would like to discuss a signage project and factory-direct pricing.`;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const steps = [
    { 
      no: '01', 
      title: 'Technical Consultation', 
      desc: 'Expert analysis of signage requirements and site conditions.',
      icon: <svg className="w-12 h-12 mb-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
    },
    { 
      no: '02', 
      title: 'Precision 3D Mockup', 
      desc: 'Visualizing final aesthetics with industrial-grade 3D renderings.',
      icon: <svg className="w-12 h-12 mb-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14v10m0 0l-8-4m8 4l8-4m-8 4L4 17" /></svg>
    },
    { 
      no: '03', 
      title: 'Shop Drawing', 
      desc: 'Detailed engineering schematics for structural and electrical systems.',
      icon: <svg className="w-12 h-12 mb-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
    },
    { 
      no: '04', 
      title: 'CNC Fabrication', 
      desc: 'High-precision cutting and assembly using advanced automation.',
      icon: <svg className="w-12 h-12 mb-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
    },
    { 
      no: '05', 
      title: 'Automotive Coating', 
      desc: 'Dust-free finish application selected for the specified project environment.',
      icon: <svg className="w-12 h-12 mb-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
    },
    { 
      no: '06', 
      title: 'LED Integration', 
      desc: 'Multi-point wiring with LED modules selected for the project specification.',
      icon: <svg className="w-12 h-12 mb-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
    },
    { 
      no: '07', 
      title: 'Illumination Quality Checks',
      desc: 'Project-specific QC including illumination trials and final checks.',
      icon: <svg className="w-12 h-12 mb-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    },
    { 
      no: '08', 
      title: 'Global DDP Shipping', 
      desc: 'Secure industrial crating and door-to-door logistics management.',
      icon: <svg className="w-12 h-12 mb-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
    },
  ];

  return (
    <>
      <JsonLd data={englishHomeJsonLd} />
      <main id="main">
        {/* Factory-led, full-bleed hero: show the production base and give buyers two clear next steps. */}
        <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-slate-950 text-white lg:min-h-[calc(100svh-132px)]" aria-labelledby="home-project-title">
          <HomeHeroCarouselBackground />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,6,23,0.96)_0%,rgba(2,6,23,0.82)_34%,rgba(2,6,23,0.48)_66%,rgba(2,6,23,0.2)_100%)]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(2,6,23,0.72)_0%,transparent_35%)]" />

          <div className="mx-auto flex min-h-[680px] w-[90%] max-w-[1600px] flex-col justify-between py-10 lg:min-h-[calc(100svh-132px)] lg:py-4">
            <div className="max-w-[900px]">
              <p className="mb-6 flex items-center gap-5 text-sm font-black uppercase tracking-[0.22em] text-white/95 sm:text-base sm:tracking-[0.28em]">
                <span className="inline-block h-px w-12 bg-white/80" aria-hidden="true" />
                From Our Factory. To Your Project.
              </p>
              <h1 id="home-project-title" className="mb-6 max-w-[1100px] text-5xl font-black leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-6xl xl:text-[5.5rem]">
                Your Signage.<br />
                <span className="text-sky-300">Our Factory.</span><br />
                Built for Your Project.
              </h1>
              <p className="mb-8 max-w-4xl text-lg leading-relaxed text-slate-100 sm:text-xl xl:text-[1.75rem]">
                Bespoke wayfinding and architectural signage. Manufactured in Dalian. Delivered worldwide.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-[72px] items-center justify-center gap-4 rounded-sm bg-[#f0e8dc] px-10 py-5 text-lg font-bold text-slate-950 shadow-[0_12px_40px_rgba(0,0,0,0.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_18px_48px_rgba(0,0,0,0.32)] sm:min-w-[320px]"
                  style={{ color: '#0f172a' }}
                >
                  Get a Signage Quote
                  <span aria-hidden="true" className="text-xl transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
                <a
                  href={virtualFactoryTourUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-14 items-center gap-3 self-start px-2 text-base font-bold text-white transition-colors hover:text-sky-200 sm:ml-4"
                >
                  <span className="border-b border-white/70 pb-1 group-hover:border-sky-200">Inside Our Factory</span>
                  <span aria-hidden="true" className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </a>
              </div>
              <p className="mt-6 text-base leading-relaxed text-white sm:text-lg">Free design &amp; mockup support · First reply within 8 hours by WhatsApp or email.</p>
              <p className="mt-3 text-sm font-semibold tracking-wide text-white sm:text-base">MOQ 1 set · Typical production 7–15 days · 1-year warranty</p>
            </div>

            <div className="mt-12 flex flex-col gap-5 border-t border-white/25 pt-6 sm:flex-row sm:items-end sm:justify-between sm:pt-8 lg:mt-14">
              <p className="text-[10px] font-black uppercase tracking-[0.15em] text-white/95 sm:text-xs sm:tracking-[0.2em]">
                Custom Engineered <span className="mx-2 text-sky-300">/</span> Factory Direct <span className="mx-2 text-sky-300">/</span> Global Delivery
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/95 sm:text-xs sm:tracking-[0.2em]">Dalian, China <span className="mx-2 text-sky-300">/</span> Our Manufacturing Base</p>
                <Link href="/projects" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-white underline decoration-white/50 underline-offset-4 transition hover:text-sky-200 hover:decoration-sky-200 sm:text-sm">
                  Browse Real Projects <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <PylonWeatherScene placement="home" />
        <FeaturedSignProducts />
        <BrandLogoMarquee />
        <HomeProjectEvidence />

        {/* 2. THE ZYD WAY: PRODUCTION PROCESS (Artistic Grid) */}
        <section className="section bg-slate-100 py-32 lg:py-48">
          <div className="container">
            <div className="text-center mb-24 reveal">
              <div className="text-blue-600 font-bold uppercase text-[11px] tracking-[0.4em] mb-4">Industrial Excellence</div>
              <h2 className="text-5xl lg:text-6xl font-black text-slate-950 uppercase tracking-tighter mb-6">Our 8-Step <br className="lg:hidden"/>Fabrication Journey</h2>
                <p className="text-slate-600 max-w-3xl mx-auto text-lg font-medium leading-relaxed">Combining skilled fabrication with structured production checks for project-specific signage delivery.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
              {steps.map((s, i) => (
                <div key={i} className="step-card reveal group/card">
                  <div className="flex justify-between items-start w-full mb-8">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover/card:bg-blue-600 group-hover/card:text-white transition-all duration-500 shadow-sm border border-slate-100">
                      {s.icon}
                    </div>
                    <span className="text-4xl font-black text-slate-100 italic tracking-tighter group-hover/card:text-blue-50 transition-colors duration-500 leading-none">{s.no}</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4 group-hover/card:text-blue-600 transition-colors">{s.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium group-hover/card:text-slate-700 transition-colors">{s.desc}</p>
                  
                  <div className="mt-8 pt-8 border-t border-slate-50 w-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-500">
                    <div className="h-1 w-12 bg-blue-600 rounded-full"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. INSIDE OUR FACTORY */}
        <section className="section bg-white py-20 lg:py-28">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="reveal max-w-xl">
                <div className="text-blue-600 font-black uppercase text-[10px] tracking-[0.4em] mb-5 border-l-2 border-blue-600 pl-4">ABOUT ZYD SIGNAGE</div>
                <h2 className="text-4xl lg:text-5xl font-black text-slate-950 uppercase tracking-tight leading-[1.02] mb-6">See How Our Signage Is Made</h2>
                <p className="text-slate-600 text-lg leading-relaxed font-medium mb-8">Take a short look inside our Dalian factory, then contact us to arrange a live tour or discuss your signage project.</p>
                <div className="flex flex-col sm:flex-row gap-5">
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Hi Aaron, I would like to arrange a full factory tour and discuss a signage project.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-green-base"
                  >
                    Arrange a Live Tour
                  </a>
                  <Link href="/contact" className="button-green-base">Get Free Quote</Link>
                </div>
              </div>
              <div className="reveal relative group">
                <div className="rounded-[1.5rem] overflow-hidden shadow-xl aspect-[4/3] bg-slate-100">
                  <Link href="/videos/factory-tour" className="relative block w-full h-full" aria-label="Watch the ZYD Signage factory tour video">
                    <Image src="/assets/images/factory-video-poster.jpg" alt="Preview of the ZYD Signage factory tour video" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
                      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-emerald-600 text-3xl shadow-xl transition-transform group-hover:scale-105" aria-hidden="true">▶</span>
                      <span className="sr-only">Watch Factory Tour · 2 minutes 49 seconds</span>
                    </span>
                    <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg">Watch Factory Tour · 2:49</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. QUALITY & COMPLIANCE (Refined Image 2 Proportions) */}
        <section className="section bg-slate-50 border-y border-slate-100 py-20 lg:py-32 overflow-hidden">
          <div className="max-w-[1600px] w-[95%] mx-auto relative z-10">
            <div className="home-quality-grid grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-10 lg:gap-16 items-center">
              <div className="reveal max-w-xl">
                <div className="text-blue-600 font-black uppercase text-[10px] tracking-[0.4em] mb-4 border-l-2 border-blue-600 pl-4">Quality Assurance</div>
                <h2 className="mb-6 uppercase tracking-tighter text-slate-900 leading-[0.95] text-5xl lg:text-6xl">Global <br/>Compliance & <br/>Quality Standards</h2>
                <p className="text-slate-700 mb-12 text-lg leading-relaxed font-medium opacity-80">Certification, component selection, and electrical safety requirements are reviewed against each project brief and destination.</p>
                <div className="grid grid-cols-2 gap-4 lg:gap-5">
                  {[
                    { label: 'Quality Management', desc: 'Process reviewed per project' },
                    { label: 'Electrical Requirements', desc: 'Checked against destination' },
                    { label: 'Inspection Scope', desc: 'Agreed before production' },
                    { label: 'Component Selection', desc: 'Matched to the specification' },
                  ].map((cert, idx) => (
                    <div key={idx} className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="font-black text-blue-600 text-base mb-1">{cert.label}</div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-slate-600">{cert.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="home-quality-media reveal relative flex flex-col lg:block min-w-0">
                <div className="relative rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.15)] border-[12px] border-white w-full aspect-square lg:aspect-[4/3]">
                  <Image src="/assets/images/factory-overview.jpg" alt="Factory QC" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                
                {/* Right Floating Vertical Card (Image 2 Proportions) */}
                <div className="home-quality-card relative mt-5 w-full bg-white p-5 rounded-3xl shadow-xl border border-white z-20 lg:mt-0 lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:w-[55%] lg:p-8">
                  <div className="grid grid-cols-2 gap-5 lg:grid-cols-1 lg:gap-8">
                    {[
                      { 
                        t: 'Factory Direct', 
                        d: 'In-House Production', 
                        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M3 7v1h18V7l-2-4H5L3 7zM19 8v10M5 8v10M9 8v10M15 8v10"/></svg> 
                      },
                      { 
                        t: '20 Years', 
                        d: 'Industry Experience', 
                        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> 
                      },
                      { 
                        t: 'Quality Process',
                        d: 'Documented Checks',
                        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> 
                      },
                      { 
                        t: 'Global Delivery', 
                        d: 'Reliable Worldwide Supply', 
                        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg> 
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="flex min-w-0 flex-col items-start gap-3 lg:flex-row lg:items-center lg:gap-4 group">
                        <div className="w-10 h-10 lg:w-14 lg:h-14 bg-blue-50 rounded-full flex items-center justify-center shrink-0 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-slate-950 font-black text-[14px] uppercase tracking-wider mb-1 leading-tight">{item.t}</div>
                          <div className="text-slate-600 font-bold text-[11px] leading-tight opacity-80">{item.d}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Export packing proof sits after quality checks and before product discovery. */}
        <section className="section bg-white py-16 lg:py-20" aria-labelledby="home-packaging-title">
          <div className="container">
            <div className="mb-9 text-center">
              <div className="text-blue-600 font-black uppercase text-[10px] tracking-[0.35em] mb-3">PACKING & GLOBAL DELIVERY</div>
              <h2 id="home-packaging-title" className="text-3xl lg:text-4xl font-black uppercase tracking-tight text-slate-950">Signage Packing for Export</h2>
              <p className="mx-auto mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">Project-sized wooden crates and protective packing help prepare custom signs for international shipment. Packing details are confirmed against the sign size, weight and delivery plan.</p>
            </div>
            <HomePackagingCarousel />
          </div>
        </section>

        {/* 4. GLOBAL SIGNAGE POSTER */}
        <section className="bg-slate-100 py-8 px-0 lg:py-12">
          <div className="bg-slate-950 px-6 py-10 text-white lg:px-12 lg:py-14">
            <div className="w-full">
              <div className="reveal w-full">
                <div className="text-blue-300 font-black uppercase text-[10px] tracking-[0.35em] mb-4">B2B SIGNAGE SOLUTIONS</div>
                <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.95] mb-5">Custom Signage for Global Projects</h2>
                <p className="text-slate-300 text-base lg:text-lg leading-relaxed font-medium">OEM/ODM signage manufacturing for contractors, architects, and brands — from technical coordination to factory production and global delivery.</p>
              </div>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                {['Factory Direct', 'OEM / ODM Support', 'Project-Based Production'].map((item) => (
                  <div key={item} className="border-l-2 border-blue-400/70 pl-4 text-sm font-black uppercase tracking-wider text-slate-200">{item}</div>
                ))}
              </div>
            </div>
          </div>
          <div className="reveal mx-auto my-6 w-[94%] max-w-[1672px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-[0_20px_60px_rgba(10,39,84,0.12)] lg:my-10">
            <Image
              src="/assets/images/global-signage-poster-premium.jpg"
              alt="ZYD custom signage and architectural sign collection"
              width={1672}
              height={941}
              quality={90}
              sizes="(min-width: 1780px) 1672px, 94vw"
              className="block h-auto w-full"
            />
          </div>
        </section>

        {/* 5. PRODUCTS PREVIEW */}
        <section className="section bg-slate-100 py-20 lg:py-24">
          <div className="container">
            <div className="flex justify-between items-end mb-12 reveal">
              <div>
                <h2 className="uppercase tracking-tighter text-slate-900">Signage Solutions</h2>
                <p className="text-slate-600 font-medium text-sm mt-1">Bespoke manufacturing for global architectural projects.</p>
              </div>
              <Link href="/products" className="text-blue-600 font-bold uppercase text-[11px] tracking-widest border-b border-blue-100 hover:border-blue-600 transition-all pb-0.5">
                View Full Catalog &rarr;
              </Link>
            </div>
            <div id="home-products-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {[
                { title: 'Halo-Lit Letters', img: 'halo-lit-blue-letters-workshop.webp', id: 'custom-halo-lit-letters' },
                { title: 'Wayfinding Systems', img: 'hero-wayfinding.jpg', id: 'architectural-wayfinding-system' },
                { title: 'Medical Signage', img: 'hero-medical.jpg', id: 'medical-care-signage' },
                { title: 'Monument Signs', img: 'cat-outdoor.webp', id: 'outdoor-pylon-monument-sign' },
                { title: 'LED Light Boxes', img: 'cat-lightbox.jpg', id: 'ultra-slim-led-light-box' },
                { title: 'LED Neon Signs', img: 'cat-neon.webp', id: 'custom-led-neon-sign' },
                { title: 'Acrylic & Metal Logo Panels', img: 'guides/zyd-3d-metal-logo-sign.webp', id: 'metal-acrylic-logo-sign' },
                { title: 'Landscape & Furniture', img: 'landscape-bench.jpg', id: 'custom-landscape-furniture' },
                { title: 'Complete Systems', img: 'cat-system.jpg', id: 'complete-signage-system' },
                { title: 'Outdoor Waste Bin', img: 'outdoor-waste-bin.jpg', id: 'outdoor-waste-bin' },
                { title: 'Custom Planter Box', img: 'custom-planter-box.jpg', id: 'custom-planter-box' },
                { title: 'Acrylic Desk Sign', img: 'acrylic-desk-sign.jpg', id: 'acrylic-desk-sign' },
                { title: 'Portable Metal A-Frame Sign', img: 'a-frame-sign.webp', id: 'portable-metal-a-frame-sign' },
              ].map((p, i) => (
                // Every card carries an id, so the link always resolves to its own
                // detail page. The old `p.id ? ... : '/products'` fallback hid the
                // eight cards that were missing one behind the catalog page.
                <Link
                  href={`/products/${p.id}`}
                  key={i}
                  className="reveal group block"
                  hidden={!showAllProducts && i >= 8}
                >
                  <div className="relative overflow-hidden rounded-xl mb-4 h-60 bg-slate-100 border border-slate-50">
                    <Image src={`/assets/images/${p.img}`} alt={p.title} unoptimized={p.id === 'metal-acrylic-logo-sign'} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h4 className="font-black text-slate-900 mb-1 uppercase text-xs">{p.title}</h4>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-2">
                    <span>MOQ: 1 set</span>
                    <span>Lead Time: 7–15 days</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest group-hover:text-blue-600 transition-colors">Details</span>
                </Link>
              ))}
            </div>
            <button
              type="button"
              className="mx-auto mt-12 block border-b border-blue-200 pb-1 text-blue-600 font-bold uppercase text-[11px] tracking-widest hover:border-blue-600 transition-all"
              aria-expanded={showAllProducts}
              aria-controls="home-products-grid"
              onClick={() => setShowAllProducts((current) => !current)}
            >
              {showAllProducts ? 'Show fewer products' : 'Show all products'}
            </button>
          </div>
        </section>

        {/* 5b. INSIGHTS / GUIDES */}
        <section className="section bg-slate-100 py-20 lg:py-24 border-t border-slate-200">
          <div className="container">
            <div className="flex justify-between items-end mb-12 reveal">
              <div>
                <h2 className="uppercase tracking-tighter text-slate-900">Signage Insights</h2>
                <p className="text-slate-600 font-medium text-sm mt-1">Buying guides for custom signage projects.</p>
              </div>
              <Link href="/guides" className="text-blue-600 font-bold uppercase text-[11px] tracking-widest border-b border-blue-100 hover:border-blue-600 transition-all pb-0.5">
                All Guides &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {[
                {
                  tag: 'Buying Guide',
                  title: 'How Much Do Custom Channel Letters Cost?',
                  desc: 'The project inputs that shape a channel letter quotation.',
                  href: '/guides/how-much-do-custom-channel-letters-cost',
                },
                {
                  tag: 'Comparison',
                  title: 'Front-Lit vs Halo-Lit Channel Letters',
                  desc: 'Which illumination style suits the wall and the brand.',
                  href: '/guides/front-lit-vs-halo-lit-channel-letters',
                },
                {
                  tag: 'Buying Guide',
                  title: 'How to Choose the Right Sign for Your Business',
                  desc: 'Match the sign format to the site, viewer, and message.',
                  href: '/guides/how-to-choose-the-right-sign-for-your-business',
                },
                {
                  tag: 'Materials',
                  title: '304 Stainless Steel vs Galvanized Steel',
                  desc: 'Material selection logic for outdoor signage.',
                  href: '/guides/304-stainless-steel-vs-galvanized-steel-outdoor-signs',
                },
                {
                  tag: 'Wayfinding Planning',
                  title: 'Wayfinding Sign Installation Height',
                  desc: 'Practical height references for wall, overhead, freestanding, and accessible signs.',
                  href: '/guides/signage-installation-height',
                },
              ].map((g, i) => (
                <Link href={g.href} key={i} className="reveal group block bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-3">{g.tag}</div>
                  <h4 className="font-black text-slate-900 mb-3 uppercase text-xs leading-relaxed">{g.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium mb-4">{g.desc}</p>
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest group-hover:text-blue-600 transition-colors">Read Guide</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 5. 360° VIRTUAL FACTORY TOUR */}
        <section className="home-inquiry section bg-slate-100 py-12 lg:py-28">
          <div className="container">
            <div className="rounded-[2rem] bg-slate-950 p-6 lg:p-10 shadow-[0_30px_90px_rgba(10,39,84,0.14)] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-center">
                <div className="order-2 lg:order-1">
                  <a
                    href={virtualFactoryTourUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View the interactive Alibaba virtual factory tour"
                    className="group block overflow-hidden rounded-[1.5rem] border border-white/15 bg-slate-900 shadow-2xl"
                  >
                    <Image
                      src="/assets/images/vr-tour-preview.jpg"
                      alt="Preview of the interactive ZYD virtual factory tour"
                      width={1754}
                      height={1033}
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </a>
                </div>
                <div className="order-1 lg:order-2 text-white">
                  <div className="text-blue-300 font-black uppercase text-[10px] tracking-[0.35em] mb-4">Step Inside Our Facility</div>
                  <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[0.95] mb-5">360° Virtual Factory Tour</h2>
                  <p className="text-slate-300 text-base lg:text-lg leading-relaxed font-medium mb-8">Explore our signage production environment online, then connect with the team behind your next project.</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a href={virtualFactoryTourUrl} target="_blank" rel="noopener noreferrer" className="button button-green-base px-7 py-3 text-center">View Interactive Tour</a>
                    <span className="flex items-center text-xs font-bold text-slate-300">Click the preview or button to open the full VR tour.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FACTORY DIRECT ADVANTAGES */}
        <section className="section bg-slate-100 py-20 lg:py-28">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-stretch">
              <div className="reveal relative min-h-[420px] overflow-hidden rounded-[2rem] bg-slate-900 text-white">
                <Image
                  src="/assets/images/hero-bg-factory-aerial.jpg"
                  alt="ZYD signage manufacturing facility"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent"></div>
                <div className="relative z-10 flex h-full min-h-[420px] flex-col justify-end p-8 lg:p-12">
                  <div className="text-blue-300 font-black uppercase text-[10px] tracking-[0.35em] mb-4">Factory Direct Signage</div>
                  <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[0.95] mb-5">Built at the Source.</h2>
                  <p className="max-w-lg text-slate-200 text-base lg:text-lg leading-relaxed font-medium">From technical coordination to final quality checks, keep your signage project connected to the team that makes it.</p>
                </div>
              </div>
              <div className="reveal rounded-[2rem] bg-white border border-slate-200 p-5 sm:p-8 lg:p-12 shadow-[0_30px_80px_rgba(10,39,84,0.08)]">
                <div className="max-w-xl">
                  <div className="text-blue-600 font-black uppercase text-[10px] tracking-[0.35em] mb-4">Why Work Direct?</div>
                  <h2 className="text-3xl lg:text-4xl font-black text-slate-950 uppercase tracking-tight leading-tight mb-5">One partner for your signage program.</h2>
                  <p className="text-slate-500 text-base lg:text-lg leading-relaxed font-medium mb-8">Coordinate custom signage with factory production, established quality processes, and worldwide delivery support in one streamlined workflow.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { t: 'Factory Direct', d: 'In-House Production', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M3 7v1h18V7l-2-4H5L3 7zM19 8v10M5 8v10M9 8v10M15 8v10"/></svg> },
                      { t: '20 Years', d: 'Industry Experience', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
                      { t: 'Quality Process', d: 'Documented Checks', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
                      { t: 'Global Delivery', d: 'Reliable Worldwide Supply', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg> },
                    ].map((item) => (
                      <div key={item.t} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                        <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0 text-blue-600">{item.icon}</div>
                        <div>
                          <div className="text-slate-950 font-black text-xs uppercase tracking-wider mb-1">{item.t}</div>
                          <div className="text-slate-600 font-bold text-[10px] uppercase tracking-wide">{item.d}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link href="/contact" className="button button-green-base mt-8 px-8 py-3">Discuss Your Signage Project</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. PEOPLE BEHIND THE SIGNAGE */}
        <section className="section bg-slate-100 py-20 lg:py-28">
          <div className="container">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 reveal">
              <div className="max-w-3xl">
                <div className="text-blue-600 font-black uppercase text-[10px] tracking-[0.35em] mb-4">People Behind the Signage</div>
                <h2 className="text-4xl lg:text-6xl font-black text-slate-950 uppercase tracking-tight leading-[0.95] mb-5">Craftsmanship starts with people.</h2>
                <p className="text-slate-600 text-base lg:text-lg leading-relaxed font-medium">The signs we make are shaped by the people who plan, build, review, and deliver them. Our shared work, training, and time together keep collaboration close to every project.</p>
              </div>
              <div className="text-slate-600 text-xs font-black uppercase tracking-[0.25em] lg:max-w-xs lg:text-right">Team culture / Practical craft / Client-focused collaboration</div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 lg:gap-8 items-stretch">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="reveal relative sm:row-span-2 aspect-[3/2] sm:aspect-auto sm:min-h-[360px] bg-white rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm">
                  <Image src="/assets/images/team-collage.jpg" alt="Entrance and courtyard of the ZYD Signage factory in Dalian" fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="reveal bg-white rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm">
                  <Image src="/assets/images/team-annual-event.jpg" alt="ZYD team gathered at an annual company event" width={1920} height={1280} sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="w-full h-auto aspect-[3/2] sm:aspect-auto sm:h-64 object-cover" />
                </div>
                <div className="reveal bg-white rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm">
                  <Image src="/assets/images/team-15th-anniversary.jpg" alt="ZYD Signage team listening to a speech at the company’s 15th anniversary celebration" width={6000} height={4000} sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="w-full h-auto aspect-[3/2] sm:aspect-auto sm:h-64 object-cover object-[45%_55%]" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 content-start">
                <div className="reveal col-span-2 bg-white rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm">
                  <Image src="/assets/images/team-training.jpg" alt="ZYD team in green shirts holding a company banner beneath a bridge" width={1920} height={1280} sizes="(min-width: 1024px) 42vw, 100vw" className="w-full h-auto aspect-[3/2] sm:aspect-auto sm:h-72 object-cover" />
                </div>
                <div className="reveal bg-white rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm">
                  <Image src="/assets/images/team-group-small.jpg" alt="ZYD team group photo at a company gathering" width={320} height={213} sizes="(min-width: 1024px) 20vw, 50vw" className="w-full h-auto aspect-[3/2] sm:aspect-auto sm:h-40 object-cover" />
                </div>
                <div className="reveal bg-white rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm">
                  <Image src="/assets/images/team-group-green.jpg" alt="ZYD team group photo in coordinated work shirts" width={320} height={213} sizes="(min-width: 1024px) 20vw, 50vw" className="w-full h-auto aspect-[3/2] sm:aspect-auto sm:h-40 object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. B2B PROJECT TRUST */}
        <section className="section bg-slate-950 text-white py-20 lg:py-24">
          <div className="container">
            <div className="max-w-3xl mb-12 reveal">
              <div className="text-blue-300 font-black uppercase text-[10px] tracking-[0.35em] mb-4">Built for B2B Signage Projects</div>
              <h2 className="text-4xl lg:text-6xl font-black uppercase tracking-tight leading-[0.95] mb-5">A clear path from brief to delivery.</h2>
              <p className="text-slate-300 text-base lg:text-lg leading-relaxed font-medium">Coordinate your signage program with the production, quality, delivery, and OEM/ODM support already built into our workflow.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: 'Factory Direct', text: 'In-house signage production connected to your project team.' },
                { title: 'Quality Control', text: 'Established quality processes and project-specific final checks.' },
                { title: 'Global DDP Delivery', text: 'Worldwide delivery support for coordinated signage programs.' },
                { title: 'OEM & ODM Coordination', text: 'Technical coordination for contractors, architects, and brands.' },
              ].map((item) => (
                <div key={item.title} className="reveal rounded-3xl border border-white/15 bg-white/10 p-6 lg:p-7">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300 text-xl font-black">↗</div>
                  <h3 className="text-lg font-black uppercase tracking-tight mb-3">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300 font-medium">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CALL TO ACTION */}
        <section id="contact" className="section bg-slate-950 text-white relative overflow-hidden py-24">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            {/* A local SVG cannot go through the image optimiser without
                enabling dangerouslyAllowSVG, so it is served as-is. */}
            <Image src="/assets/images/grid-pattern.svg" alt="Pattern" fill unoptimized sizes="100vw" className="object-cover" />
          </div>
          <div className="container relative z-10 text-center max-w-xl">
            <div className="reveal">
              <h2 className="mb-4 uppercase">Ready to Start?</h2>
              <p className="text-slate-300 mb-10 text-base">Contact our engineering team for expert technical support and factory-direct pricing.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="button button-green-base px-10 py-3">
                  Get a Free Quote
                </Link>
                <WhatsAppCta
                  label="Send Artwork"
                  message="Hi Aaron, I would like to send artwork for a signage project."
                  brief={{
                    product: 'a signage project',
                    items: [
                      'Artwork or logo file',
                      'Sign types, approximate sizes and quantities',
                      'Indoor or outdoor location and mounting surface',
                      'Finish and lighting direction',
                      'Site photos and ship-to country',
                    ],
                  }}
                  className="inline-flex items-center justify-center rounded border border-emerald-300 px-10 py-3 font-bold uppercase text-[12px] text-emerald-100 hover:bg-emerald-400 hover:text-slate-950 transition-all"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 9. ONLINE ADVISOR & PROJECT INQUIRY */}
        <section className="section bg-slate-100 py-20 lg:py-28">
          <div className="container">
            <button type="button" onClick={handleAdvisorWhatsApp} className="advisor-bar reveal group mb-8 flex w-full flex-wrap items-center justify-between gap-4 rounded-[2rem] p-5 text-left shadow-2xl transition-transform hover:-translate-y-1 sm:gap-6 sm:p-6 lg:flex-nowrap lg:p-8">
              <div className="flex min-w-0 items-center gap-5">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-xl font-black text-slate-950">A</span>
                <div>
                  <div className="text-emerald-300 font-black uppercase text-[10px] tracking-[0.35em] mb-2">Online Advisor · Available on WhatsApp</div>
                  <h2 className="text-xl sm:text-2xl lg:text-4xl font-black uppercase tracking-tight break-words">Talk to Aaron about your signage project</h2>
                </div>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-xl font-black text-slate-950 transition-transform group-hover:rotate-45">↗</span>
            </button>

            <div className="reveal rounded-[2rem] bg-white border border-slate-200 p-8 lg:p-12 shadow-[0_30px_80px_rgba(10,39,84,0.08)]">
              <div className="mb-8">
                <div className="text-blue-600 font-black uppercase text-[10px] tracking-[0.35em] mb-3">Start Your Project</div>
                <h2 className="text-3xl lg:text-4xl font-black text-slate-950 uppercase tracking-tight">Project Inquiry</h2>
              </div>
              <InquiryNextSteps />
              <form className="space-y-5" onSubmit={handleInquirySubmit} onFocusCapture={handleInquiryFocus}>
                {/* Anti-abuse fields. Kept off-screen and untabbable, never shown to visitors. */}
                <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                  <label htmlFor="home-company-website">Company website</label>
                  <input ref={honeypotRef} id="home-company-website" type="text" name="companyWebsite" tabIndex={-1} autoComplete="off" />
                </div>
                <input ref={startedAtRef} type="hidden" name="formStartedAt" defaultValue="" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <input id="home-full-name" type="text" name="fullName" value={formData.fullName} onChange={handleInquiryChange} placeholder="Full Name *" aria-label="Full name for your signage project inquiry" required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-blue-600 font-bold" />
                  <input id="home-email-address" type="email" required name="email" value={formData.email} onChange={handleInquiryChange} placeholder="Email Address *" aria-label="Email address for your signage project inquiry" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-blue-600 font-bold" />
                </div>
                <input id="home-company-name" type="text" name="company" value={formData.company} onChange={handleInquiryChange} placeholder="Company Name" aria-label="Company name for your signage project inquiry" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-blue-600 font-bold" />
                <label htmlFor="home-project-details" className="block text-sm font-bold text-slate-700">Tell us about your sign *</label>
                <textarea id="home-project-details" name="details" value={formData.details} onChange={handleInquiryChange} placeholder="Sign type, approximate dimensions, quantity and delivery country. Unknown details are welcome." aria-label="Project details for your signage inquiry" rows={4} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-blue-600 font-bold resize-none" />
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                  <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">Send Drawings Directly on WhatsApp</h3>
                  <p className="mt-2 text-xs font-medium text-slate-600">PDF, AI or PSD — send them in the chat and they reach our engineering team immediately. No second form, no re-typing.</p>
                  <button type="button" onClick={handleDrawingsWhatsApp} className="button button-green-base w-full mt-4 py-4 rounded-full font-black">Send Drawings on WhatsApp</button>
                  <p className="mt-3 text-xs font-medium text-slate-600">WhatsApp opens in a new tab. Tap the attach icon in the chat, select your files, and send.</p>
                  <p className="mt-2 text-[11px] font-medium text-slate-500">You can send drawings before or after submitting the form.</p>
                </div>
                <button type="submit" disabled={isSubmitting} className="button button-green-base w-full py-4 rounded-full font-black disabled:cursor-not-allowed disabled:opacity-70">{isSubmitting ? 'SENDING...' : 'SUBMIT INQUIRY'}</button>
                {submitMessage && <p role="status" aria-live="polite" className={`text-center text-sm font-bold ${submitMessageType === 'error' ? 'text-red-600' : 'text-emerald-600'}`}>{submitMessage}</p>}
                {leadReceived && lastSubmitted && (
                  <a
                    href={buildWhatsAppUrl(lastSubmitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center text-xs font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors"
                  >
                    Need a faster reply? Send this inquiry on WhatsApp
                  </a>
                )}
                <button type="button" onClick={handleInquiryEmail} className="w-full text-xs font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors">Prefer email? Send to {siteConfig.salesEmail}</button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
