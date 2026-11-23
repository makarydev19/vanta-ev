import type { ReserveContent } from "@/types/content";

export const reserve: ReserveContent = {
  index: "05",
  label: "RESERVE",
  title: "NINETY-NINE WILL BE BUILT.",
  sub: "One could carry your name.",
  body: "Reservations open to the public on 14 March 2027. Leave your details and a VANTA client advisor will contact you within 48 hours with a private viewing invitation.",
  slots: { remaining: 63, total: 99, label: "BUILD SLOTS REMAINING" },
  markets: ["Europe", "United Kingdom", "Middle East", "North America", "Asia-Pacific"],
  fields: {
    name: "Full name",
    email: "Email address",
    market: "Market",
    consent: "I agree to be contacted about UMBRA.",
  },
  submit: "Request a private viewing",
  sending: "Sending…",
  success: {
    title: "REQUEST RECEIVED.",
    body: "Thank you, {firstName}. Your advisor will be in touch within 48 hours.",
    edit: "Edit details",
  },
  errors: {
    name: "Enter your full name so your advisor knows who to ask for.",
    email: "That email looks incomplete — check for an @ and a domain.",
    consent: "Tick the box so we can contact you.",
  },
};
