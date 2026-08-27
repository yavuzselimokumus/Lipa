/**
 * Editorial content placeholders: reviews and FAQ copy.
 * Review quotes are NOT real and must be replaced with actual Google
 * reviews before launch — each is clearly marked below.
 */

export interface Review {
  quote: string;
  author: string;
  isPlaceholder: true;
}

export const reviews: Review[] = [
  {
    quote: "[REAL GOOGLE REVIEW TO BE INSERTED]",
    author: "Google Guest",
    isPlaceholder: true,
  },
  {
    quote: "[REAL GOOGLE REVIEW TO BE INSERTED]",
    author: "Google Guest",
    isPlaceholder: true,
  },
  {
    quote: "[REAL GOOGLE REVIEW TO BE INSERTED]",
    author: "Google Guest",
    isPlaceholder: true,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "What are ćevapi?",
    answer:
      "Ćevapi are small, hand-shaped grilled sausages made from seasoned minced meat, a staple of Bosnian and wider Balkan cuisine. Ours are formed by hand and grilled fresh to order over an open flame.",
  },
  {
    question: "What are ćevapi served with?",
    answer:
      "Traditionally with warm somun flatbread, chopped raw onions, and kajmak — a rich, creamy dairy spread. It's a simple combination, and that's exactly the point.",
  },
  {
    question: "Do you offer kajmak?",
    answer: "Yes — kajmak is available as a side with any ćevapi or grill order.",
  },
  {
    question: "Do you offer vegetarian options?",
    answer:
      "Our menu is grill-focused, but we offer vegetarian sides including grilled vegetables, fresh salad, somun and fries. Ask your server for the full list.",
  },
  {
    question: "Do you accept reservations?",
    answer:
      "[RESTAURANT TO CONFIRM RESERVATION POLICY] — please call us directly to check availability for your party size.",
  },
  {
    question: "Do you offer takeaway?",
    answer: "Yes, takeaway is available — call ahead and your order will be ready for pickup.",
  },
  {
    question: "Do you offer delivery?",
    answer:
      "Contactless delivery is available. [RESTAURANT TO CONFIRM DELIVERY PLATFORMS / COVERAGE AREA]",
  },
  {
    question: "Where can I park?",
    answer: "[RESTAURANT TO CONFIRM LOCAL PARKING OPTIONS NEAR THE KORDONBOYU LOCATION]",
  },
  {
    question: "What are your opening hours?",
    answer:
      "We're open daily — see the Visit Us section below for the full weekly schedule. [HOURS TO BE CONFIRMED BY RESTAURANT]",
  },
  {
    question: "Do you cater for groups?",
    answer:
      "We welcome large tables and groups. [RESTAURANT TO CONFIRM GROUP / CATERING POLICY] — call ahead so we can prepare.",
  },
];
