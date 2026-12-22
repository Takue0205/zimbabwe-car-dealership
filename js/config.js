/*
 * Dealership details — replace the bracketed placeholders once with your real
 * information. Everything on the site that shows dealership contact details
 * reads from this one file.
 */
const DEALERSHIP = {
  // Brand and location (used in titles, WhatsApp messages, footer and map link)
  // The header shows a styled "Drive" wordmark; change it there if you rebrand.
  name: "Drive",
  town: "Bulawayo",

  // Phone shown to visitors and used for tel: links
  phoneDisplay: "[PHONE NUMBER]",
  phone: "", // Example: "+263 77 123 4567" (digits and + only)

  // WhatsApp number used by the floating button, car buttons and enquiry form
  whatsappDisplay: "[WHATSAPP NUMBER]",
  whatsapp: "", // Example: "+263 77 123 4567" (with country code)
  // While the number is blank, WhatsApp opens with your message pre-filled
  // and lets the visitor pick a chat. Once set, it opens a direct chat.

  email: "[EMAIL ADDRESS]",
  address: "[STREET ADDRESS], Bulawayo",

  // Opening hours — short lines, shown on the Contact page
  hours: [
    { days: "Monday – Friday", time: "[08:30 – 17:00]" },
    { days: "Saturday", time: "[08:30 – 14:00]" },
    { days: "Sunday", time: "[Closed]" }
  ],

  // Paste a Google Maps "Embed a map" iframe src here when ready, e.g.
  // "https://www.google.com/maps/embed?pb=..."
  // Leave blank to show the clearly marked map placeholder.
  mapEmbedUrl: "",

  // All prices on the site are in US dollars
  currency: "USD"
};

/* Build a WhatsApp link with a pre-filled message. */
function whatsappUrl(message) {
  const number = DEALERSHIP.whatsapp.replace(/\D/g, "");
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
}

/* Build a clickable telephone link. */
function phoneUrl() {
  const number = DEALERSHIP.phone.replace(/[^\d+]/g, "");
  return "tel:" + number;
}

/* Format a number as US dollars, e.g. 21500 -> "$21,500". */
function formatPrice(amount) {
  return "$" + Number(amount).toLocaleString("en-US");
}

/* Format kilometres with spaces/thousands separators. */
function formatMileage(km) {
  return Number(km).toLocaleString("en-US") + " km";
}
