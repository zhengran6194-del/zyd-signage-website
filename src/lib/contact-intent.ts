export type ContactIntentMethod = 'contact_form' | 'whatsapp' | 'email' | 'form_start';

const PRODUCT_INTERESTS: Record<string, string> = {
  letters: 'channel_letters',
  halo: 'halo_lit_letters',
  metal: 'metal_acrylic_logo_sign',
  pylon: 'pylon_sign',
  medical: 'healthcare_signage',
  neon: 'led_neon_sign',
  lightbox: 'led_light_box',
  wayfinding: 'wayfinding_system',
  complete: 'complete_signage_system',
  desk: 'acrylic_desk_sign',
  planter: 'planter_box',
  landscape: 'landscape_furniture',
  waste: 'outdoor_waste_bin',
  portable: 'portable_a_frame_sign',
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    __zydInternalTest?: boolean;
  }
}

/** Records contact intent without sending form values or other personal data. */
export function pushContactIntent(method: ContactIntentMethod, productKey?: string) {
  if (typeof window === 'undefined' || window.__zydInternalTest) return false;

  const productInterest = productKey ? PRODUCT_INTERESTS[productKey] : undefined;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'contact_intent',
    contact_method: method,
    lead_source: window.location.pathname,
    ...(productInterest ? { product_interest: productInterest } : {}),
  });
  return true;
}
