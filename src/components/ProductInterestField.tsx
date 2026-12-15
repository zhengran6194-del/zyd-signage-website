'use client';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';

export const productInterests = {
  letters: 'Illuminated channel letters',
  halo: 'Halo-lit letters',
  pylon: 'Pylon / monument sign',
  wayfinding: 'Architectural wayfinding and directory signs',
  medical: 'Healthcare and specialty signage',
  landscape: 'Landscape & furniture',
  neon: 'LED neon signs',
  metal: 'Acrylic & metal logo panels',
  'metal-sign': 'Architectural metal signs',
  '3d-signs': '3D signs and dimensional logos',
  'restaurant-door-signs': 'Restaurant door signs',
  'residential-door-signs': 'Residential house number signs',
  'place-making-signage': 'Placemaking and district signage',
  planter: 'Custom planter box',
  desk: 'Acrylic desk and counter signs',
  lightbox: 'LED light box signs',
  complete: 'Complete signage systems',
  waste: 'Outdoor waste bins',
  portable: 'Portable metal A-frame signs',
} as const;

const briefHints: Partial<Record<keyof typeof productInterests, string>> = {
  metal: 'Include the approximate logo width, wall surface, quantity and delivery city. You can send artwork or a wall photo by email or WhatsApp.',
  'metal-sign': 'Describe the location, overall size, preferred finish and mounting surface.',
  '3d-signs': 'Include the overall width, wall surface and whether you want lighting.',
  'restaurant-door-signs': 'List the entrance and room signs you need, the languages and the approximate sizes.',
  'residential-door-signs': 'Include the house numbers, quantity, wall finish and lighting preference.',
  'place-making-signage': 'Describe the site, key entrances and types of signs or features you need.',
  wayfinding: 'Tell us how many buildings and floors are involved. Include sign types and estimated quantities if available.',
  medical: 'Include sign types, quantities, languages, accessibility needs and delivery city. Send your floor plan or sign schedule by email or WhatsApp.',
  letters: 'Include the overall width, letter height, lighting preference and mounting surface.',
  halo: 'Include the letter height, wall color and texture, and the lighting effect you want.',
};

export function ProductInterestSelect({ initialProduct = '' }: { initialProduct?: string }) {
  const [selected, setSelected] = useState(Object.hasOwn(productInterests, initialProduct) ? initialProduct : '');
  const hint = briefHints[selected as keyof typeof productInterests];
  return <div className="space-y-3">
    <label htmlFor="product-interest" className="text-sm font-black uppercase tracking-widest text-slate-600 pl-2">Product of interest</label>
    <select id="product-interest" name="productInterest" value={selected} onChange={event => setSelected(event.target.value)} aria-describedby="product-hint" className="w-full min-w-0 px-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 font-bold">
      <option value="">Other signage / help me choose</option>
      {Object.entries(productInterests).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
    </select>
    <p id="product-hint" aria-live="polite" className="text-sm leading-relaxed text-slate-600">{hint ?? 'Share what you know about the sign, size, quantity and delivery location. We can help with the rest.'}</p>
  </div>;
}

export default function ProductInterestField() {
  const searchParams = useSearchParams();
  const product = searchParams.get('product') ?? '';
  return <ProductInterestSelect key={product} initialProduct={product} />;
}
