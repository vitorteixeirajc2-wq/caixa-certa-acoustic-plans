/** Tracking is intentionally inert. Configure consent before loading external scripts. */
export const TRACKING_INSERTION_POINTS = {
  // META PIXEL: insert real Pixel ID and consent-gated initialization here.
  metaPixelId: '',
  // GOOGLE ANALYTICS (GA4): insert real measurement ID and consent-gated initialization here.
  ga4MeasurementId: '',
  // MICROSOFT CLARITY: insert real project ID and consent-gated initialization here.
  clarityProjectId: '',
} as const;
