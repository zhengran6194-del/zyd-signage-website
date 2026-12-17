'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { footerCopy, footerStatic, headerCta, localeFromPath, languageNames, translatedPathFor } from '@/config/i18n';

export default function Footer() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const otherLocale = locale === 'ja' ? 'en' : 'ja';
  const translation = translatedPathFor(pathname, otherLocale);
  const [formVisible, setFormVisible] = useState(false);
  useEffect(() => {
    const forms = Array.from(document.querySelectorAll('main form'));
    if (!forms.length || !('IntersectionObserver' in window)) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setFormVisible(visible.size > 0);
    });
    forms.forEach((form) => observer.observe(form));
    return () => observer.disconnect();
  }, [pathname]);
  const copy = footerCopy[locale];
  const contactHref = headerCta[locale].href;
  const whatsappMessage = locale === 'ja'
    ? 'こんにちは Aaron。サイネージについて相談したいです。'
    : 'Hi Aaron, I have a question about signage.';
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const shortcuts = [
    { label: 'X · @ZYDsign', href: siteConfig.links.twitter,
      icon: <path d="M3 3h5l13 18h-5ZM21 3l-7.6 8.6M3 21l7.6-8.6"/> },
    { label: 'LinkedIn', href: siteConfig.links.linkedin,
      icon: <path fill="currentColor" stroke="none" d="M3 8h4v13H3zm2-6a2.3 2.3 0 1 1 0 4.6A2.3 2.3 0 0 1 5 2m5 6h3.8v1.8C15 7 22 6 22 13v8h-4v-7q0-3-2-3t-2 3v7h-4Z"/> },
    { label: 'TikTok · @zydsign', href: siteConfig.links.tiktok,
      icon: <path fill="currentColor" stroke="none" d="M13 2h3.5A5.5 5.5 0 0 0 22 7.5V11a9 9 0 0 1-5.5-1.9v6.4A6.5 6.5 0 1 1 10 9v3.5a3 3 0 1 0 3 3Z"/> },
    { label: '+' + siteConfig.whatsappNumber, href: 'tel:+' + siteConfig.whatsappNumber,
      icon: <path d="M15 3a7 7 0 0 1 6 6m-6-2a3 3 0 0 1 2 2M5 3h3l2 5-2.5 2a16 16 0 0 0 6.5 6.5l2-2.5 5 2v3a2 2 0 0 1-2 2C11 21 3 13 3 5a2 2 0 0 1 2-2Z"/> },
    { label: copy.whatsappAria, href: whatsappHref,
      icon: <><path d="M3 21l1.3-4.7a9 9 0 1 1 3.4 3.4Z"/><path fill="currentColor" stroke="none" d="M8 7q-2 2 0 5t5 4q3 1 4-2l-3-1.5-1 1.3q-2-1-3-3L11 9 9.8 6.8Z"/></> },
    { label: siteConfig.salesEmail, href: 'mailto:' + siteConfig.salesEmail,
      icon: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></> },
    { label: copy.quoteLabel, href: contactHref,
      icon: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h3"/></> },
  ];
  const linkClass = 'text-sm text-slate-600 hover:text-blue-600 font-bold transition-all tracking-tight';
  const headingClass = 'text-blue-950 font-black text-[11px] uppercase tracking-[0.3em] mb-12 border-b-2 border-slate-200 pb-4 inline-block';

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-100 border-t border-slate-200 pt-32 pb-16">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-16 lg:gap-32 mb-32">
          {/* Column 1: Extreme Left Logo Section (1/3) */}
          <div className="lg:w-1/3">
            <Link href="/" className="inline-block mb-12">
              {/* width/height mirror the real 4961x3508 file. The previous
                  320x160 pair described a 2:1 box for a 1.41:1 image, so this
                  was being stretched horizontally. */}
              <Image src="/assets/images/logo-correct.png" alt="ZYD Signage" width={4961} height={3508} sizes="240px" className="h-[160px] w-auto opacity-95 hover:opacity-100 transition-all" />
            </Link>
            <p className="text-slate-600 text-xs font-black leading-loose uppercase tracking-[0.4em] max-w-[280px]">
              {copy.tagline}
            </p>
          </div>

          {/* Right Section: Concentrated grid (2/3) */}
          <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-16">
            {copy.columns.map((column) => (
              <div key={column.heading}>
                <h4 className={headingClass}>{column.heading}</h4>
                <ul className="space-y-8">
                  {column.links.map((link) => (
                    <li key={link.href}><Link href={link.href} className={linkClass}>{link.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h4 className={headingClass}>{footerStatic.socialHeading[locale]}</h4>
              <ul className="space-y-8">
                {footerStatic.socialLinks.map((social) => (
                  <li key={social.key}>
                    <a href={siteConfig.links[social.key]} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {social.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={footerStatic.alibaba.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {footerStatic.alibaba.label}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:pl-4">
              <h4 className={headingClass}>{footerStatic.connectHeading[locale]}</h4>
              {/* Long translations of the contact labels (German and Russian in
                  particular) would otherwise push the page wider than the
                  viewport, because the column is narrow and the labels carry
                  wide letter spacing. */}
              <div className="footer-connect space-y-8">
                <div>
                  <div className="text-[10px] text-slate-600 font-black uppercase tracking-[0.2em] mb-2">{copy.emailLabel}</div>
                  <a href={`mailto:${siteConfig.salesEmail}`} className="text-xs text-slate-600 hover:text-blue-600 font-bold block transition-all break-all">{siteConfig.salesEmail}</a>
                </div>
                  <div>
                    <div className="text-[10px] text-slate-600 font-black uppercase tracking-[0.2em] mb-2">{copy.whatsappLabel}</div>
                    <a
                      href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hi Aaron, I have a question about signage.")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-slate-600 hover:text-green-700 font-black tracking-widest block transition-all"
                    >
                      +{siteConfig.whatsappNumber}
                    </a>
                  </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-20 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-8">
            <span className="text-[10px] text-slate-600 font-black uppercase tracking-[0.5em]">{copy.copyright} {siteConfig.companyName}</span>
            <span className="h-px w-12 bg-slate-300 hidden md:block"></span>
            <span className="text-[10px] text-slate-600 font-black uppercase tracking-[0.4em]">{copy.delivery}</span>
          </div>
          {translation && (
            <Link href={translation} lang={otherLocale} hrefLang={otherLocale}
              className="text-sm font-bold text-blue-800 hover:underline whitespace-nowrap">
              {languageNames[otherLocale]}
            </Link>
          )}
          <a
            href="#top"
            onClick={scrollToTop}
            className="text-[10px] text-blue-600 font-black uppercase tracking-widest hover:text-blue-800 transition-all group flex items-center gap-4"
          >
            {copy.backToTop}
            <span className="group-hover:-translate-y-2 transition-transform duration-300">↑</span>
          </a>
        </div>
      </div>

      <nav className="contact-rail" aria-label={locale === 'ja' ? 'お問い合わせ・SNS' : 'Contact and social links'}>
        {shortcuts.map(({ label, href, icon }) => (
          <a key={href} href={href} aria-label={label}
            {...(href.startsWith('https:') ? { target: '_blank', rel: 'noreferrer' } : {})}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
            <span aria-hidden="true">{label}</span>
          </a>
        ))}
      </nav>
      {/* Compact controls for narrow or short screens */}
      <a 
        className={`floating-whatsapp ${formVisible ? "mobile-form-visible" : ""}`} 
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={copy.whatsappAria}
      >
        <Image src="/assets/images/whatsapp-icon-3d.jpg" alt="WhatsApp" width={1254} height={1254} sizes="(max-width: 1024px) 65px, 100px" />
      </a>
      <a
        className={`floating-quote ${formVisible ? "mobile-form-visible" : ""}`}
        href={contactHref}
        aria-label={copy.quoteAria}
      >
        <span className="floating-quote-icon" aria-hidden="true">↗</span>
        <span className="floating-quote-label">{copy.quoteLabel}</span>
      </a>
    </footer>
  );
}
