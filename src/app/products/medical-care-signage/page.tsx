import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import WhatsAppCta from '@/components/WhatsAppCta';
import JsonLd from '@/components/JsonLd';


const faqs = [
  {
    question: 'Which panels and mounting options can I specify?',
    answer: 'For a lobby directory, choose a freestanding panel or a wall rail with replaceable department strips. For corridors, send the ceiling height and photos of the fixing points. For door plates, specify a flush mount or an insert holder. We can quote aluminum, acrylic and stainless steel finishes against your drawings.',
  },
  {
    question: 'Can you supply hospital signage for a project in Riyadh?',
    answer: 'Yes. We manufacture in Dalian, China. Send the delivery city and postcode, quantities and target arrival date so we can quote freight to Saudi Arabia separately from production. Your local contractor handles installation.',
  },
  {
    question: 'Can we order replacement room names without replacing the whole sign?',
    answer: 'Yes, if you specify a removable insert. Keep the room number on the fixed panel and put the clinician or department name on the insert. For an existing frame, send a photo and the insert dimensions.',
  },
  {
    question: 'What makes healthcare signage different from general commercial signage?',
    answer: 'Healthcare signage has to work for people who are stressed, moving quickly, or unfamiliar with the building, so clarity, contrast, and consistent placement matter more than decoration. Rooms, departments, and directions change more often than in most buildings, which makes a modular panel system easier to maintain over the life of the facility.',
  },
  {
    question: 'Can signage be specified for hygienic healthcare environments?',
    answer: 'Panels, edges, and graphics can be specified with surface finishes suited to routine cleaning, and mounting methods can be chosen to reduce ledges where dirt collects. The exact requirement depends on the department and the facility protocol, so the cleaning method and environment are confirmed with the project brief before production.',
  },
  {
    question: 'What should I send to a healthcare signage manufacturer for a quote?',
    answer: 'Send a floor plan or department list, the sign types and approximate quantities, artwork or brand standards, mounting surfaces, any accessibility requirements specified for the project, and the delivery destination. Photos and dimensions can help identify missing information; open items can be confirmed before a design or quotation is finalized.',
  },
  {
    question: 'What is the lead time for a medical signage package?',
    answer: 'Typical production lead time is 7–15 days depending on the number of sign types, quantity, and artwork. Allow additional time for shipping. For a phased opening, list the required delivery date for each floor.',
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function MedicalSignagePage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <main id="main">
        {/* 1. Hero */}
        <section className="bg-slate-900 text-white py-20 lg:py-24 relative overflow-hidden">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal visible">
              <div className="text-sm font-bold uppercase tracking-widest text-blue-300 mb-4">Hospital &amp; clinic sign manufacturer</div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight uppercase">
                Healthcare &amp; Specialty Signage
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-xl leading-relaxed font-medium">
                We make hospital directories, corridor signs and clinic door plates in Dalian, China. Send a floor plan or room list for a quote, including Arabic and English signs for Saudi projects.
              </p>
              <div className="product-inquiry-actions flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact?product=medical"
                  className="button button-green-base px-6 py-4 rounded-full text-white font-black text-base tracking-wide"
                >
                  Get a signage quote
                </Link>
                <WhatsAppCta label="Ask on WhatsApp" message="Hi Aaron, I need a healthcare signage quote. Can I send you our room list or floor plan?" className="inline-flex min-h-12 items-center justify-center rounded-full border border-emerald-300 bg-emerald-950 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300" />
              </div>
              <p className="mt-5 text-sm text-slate-300">
                MOQ 1 set <span className="px-2 text-blue-400">·</span> Typical production 7–15 days after artwork and specifications are confirmed
              </p>
            </div>
            <div className="reveal visible relative">
              <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full"></div>
              <Image src="/assets/images/medical-directory.webp" alt="Freestanding department directory beside the clinic entrance" width={1200} height={800} preload unoptimized className="relative w-full rounded-3xl shadow-2xl" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="container">
            <h2 className="text-3xl font-black tracking-tight text-slate-950">Hospital wayfinding signage from entrance to exam room</h2>
            <p className="mt-3 mb-8 max-w-3xl leading-relaxed text-slate-600">Use the same department name on the entrance directory, at each turn and beside the door. A visitor looking for Radiology should see that name all the way there.</p>
            <div className="grid gap-8 md:grid-cols-3">
              <article>
                <div className="flex aspect-[3/2] items-center justify-center rounded-2xl bg-slate-100">
                  <div className="flex w-[90%] items-center justify-between rounded-md border-l-8 border-teal-400 bg-[#103352] px-5 py-5 text-white shadow-lg">
                    <div className="flex-1 text-center text-xl font-bold">
                      <div lang="ar" dir="rtl" className="mb-2 text-2xl">قسم الأشعة</div>
                      Radiology
                    </div>
                    <span aria-hidden="true" className="text-4xl">&rarr;</span>
                  </div>
                </div>
                <h3 className="mt-5 text-xl font-bold">Bilingual corridor signs</h3>
                <p className="mt-2 leading-relaxed text-slate-600">This sample shows both languages sharing one arrow. For a double-sided hanging sign, mark the direction for each face on the plan.</p>
              </article>
              <article>
                <Image src="/assets/images/medical-clinic.webp" width={800} height={533} unoptimized alt="Room 205 sign next to an open clinic door" className="aspect-[3/2] w-full rounded-2xl object-cover" />
                <h3 className="mt-5 text-xl font-bold">Clinic room numbers</h3>
                <p className="mt-2 leading-relaxed text-slate-600">A wall plate beside the door keeps the number visible when the door opens. Add a removable name strip if clinicians share rooms.</p>
              </article>
              <article>
                <Image src="/assets/images/medical-tactile.webp" width={600} height={463} unoptimized alt="Brushed metal storage room plate with raised text and Braille" className="aspect-[3/2] w-full rounded-2xl object-cover" />
                <h3 className="mt-5 text-xl font-bold">Tactile room identification</h3>
                <p className="mt-2 leading-relaxed text-slate-600">For raised lettering and Braille, identify the rooms that need tactile signs and provide the language and accessibility specifications for your project.</p>
              </article>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 font-bold text-blue-800 underline underline-offset-4">
              <Link href="/guides/hospital-wayfinding-signage">Plan a hospital wayfinding system</Link>
              <Link href="/guides/saudi-arabia-signage">Prepare a bilingual sign order for Saudi Arabia</Link>
              <Link href="/guides/custom-braille-door-signs">Compare tactile door signs</Link>
            </div>
          </div>
        </section>

        <section className="bg-white pb-16" aria-labelledby="hospital-sign-updates">
          <div className="container">
            <h2 id="hospital-sign-updates" className="text-3xl font-black text-slate-950">Plan for room changes and replacement signs</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">A healthcare signage order needs a consistent specification for the next department change as well as opening day. Separate permanent room identifiers from names and information that may change.</p>
            <div className="mt-7 grid gap-6 md:grid-cols-3">
              {[
                ['Room identification', 'Assign each sign a location code. Keep the room number, approved text, size and finish together so replacement orders refer to the same design.'],
                ['Changeable names', 'For shared consulting rooms or changing departments, request a replaceable name strip or insert holder. Confirm the insert dimensions and access method on the drawing.'],
                ['Cleaning and finish review', 'Provide the cleaning products and routine used by the facility. Ask which sample, finish and graphic construction should be reviewed before approving the production specification.'],
              ].map(([title, text]) => (
                <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <h3 className="text-xl font-bold text-slate-950">{title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-700">{text}</p>
                </article>
              ))}
            </div>
            <a href="/healthcare-sign-schedule.csv" download className="mt-6 inline-block font-bold text-blue-800 underline underline-offset-4">Build your hospital sign schedule (CSV)</a>
          </div>
        </section>

        <section className="bg-slate-100 py-16">
          <div className="container grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-950">Arabic and English signage for Saudi hospitals</h2>
              <p className="mt-5 leading-relaxed text-slate-700">For a hospital in Riyadh or elsewhere in Saudi Arabia, send the approved Arabic and English names together, with a location code for each sign. Flag the longest department names so we can check line breaks and panel widths before production.</p>
              <p className="mt-4 leading-relaxed text-slate-700">For example, if two corridors lead to Radiology, list each approach separately. Your site team can then confirm the arrows against the floor plan and approve both language versions.</p>
              <Link href="/products/architectural-wayfinding-system" className="mt-5 inline-block font-bold text-blue-800 underline underline-offset-4">Explore directory and mounting options</Link>
            </div>
            <div className="rounded-3xl bg-white p-6 sm:p-9">
              <h2 className="text-2xl font-black text-slate-950">Get a quote by sign type</h2>
              <p className="mt-3 leading-relaxed text-slate-700">Start with a room list or use our sample schedule. Replace the example rows with your quantities, sizes and mounting details. Include the delivery city and postcode for freight pricing.</p>
              <a href="/healthcare-sign-schedule.csv" download className="my-5 inline-block font-bold text-blue-800 underline underline-offset-4">Download the bilingual sign schedule (CSV)</a>
              <p className="mb-5 text-sm leading-relaxed text-slate-600">For aluminum or acrylic panels, include the cleaning routine and any finish requirements. You can share the completed file by email or WhatsApp.</p>
              <Link href="/contact?product=medical" className="button button-green-base rounded-full px-6 py-4 font-bold text-white">Request a project quote</Link>
            </div>
          </div>
        </section>


        <section className="bg-white py-16">
          <div className="container max-w-5xl">
            <h2 className="text-3xl font-black text-slate-900 mb-10 uppercase tracking-tight">Frequently asked questions</h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.question} className="bg-white rounded-[2rem] border border-slate-200 p-8 shadow-sm">
                  <h3 className="text-xl font-black text-blue-700 mb-3">{faq.question}</h3>
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section className="bg-slate-50 py-20">
          <div className="container text-center">
            <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900 mb-4">Planning a healthcare signage package?</h2>
            <p className="text-slate-500 font-medium mb-8">Send the department list, sign types, mounting surfaces, and any accessibility requirement for a project-specific review.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact?product=medical" className="button button-green-base px-10 py-5 rounded-full text-white font-black text-base tracking-wide">DISCUSS YOUR PROJECT</Link>
              <Link href="/products" className="px-10 py-5 rounded-full border-2 border-slate-300 text-slate-700 font-black uppercase tracking-widest text-sm hover:border-blue-600 hover:text-blue-700 transition-all">All Products</Link>
            </div>

          </div>
        </section>
      </main>
    </>
  );
}
