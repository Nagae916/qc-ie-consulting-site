const measurementId = process.env.NEXT_PUBLIC_GA_ID?.trim();

export const gaId = process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
  && measurementId && /^G-[A-Z0-9]+$/.test(measurementId) ? measurementId : null;

type EventParams = Record<string, string | number | boolean>;
type EventName = "quiz_complete" | "neighbor_link_click" | "next_step_click" | "service_inquiry_click";

declare global {
  interface Window {
    gtag?: (command: "event", name: EventName, params: EventParams) => void;
  }
}

function track(name: EventName, params: EventParams) {
  if (gaId && typeof window !== "undefined") window.gtag?.("event", name, params);
}

export const trackQuizComplete = (params: EventParams = {}) => track("quiz_complete", params);
export const trackNeighborLinkClick = (params: EventParams = {}) => track("neighbor_link_click", params);
export const trackNextStepClick = (params: EventParams = {}) => track("next_step_click", params);
export function trackServiceInquiryClick(audience: "corporate" | "individual", action: "select" | "contact") {
  track("service_inquiry_click", { audience, action });
}
