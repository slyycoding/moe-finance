export const SITE = {
  url: "https://moefinancial.com.au",
  name: "Moe Financial",
  broker: "Mohammed Elsayyed",
  phoneDisplay: "0481 293 396",
  phoneHref: "tel:+61481293396",
  email: "contact@moefinancial.com.au",
  emailHref: "mailto:contact@moefinancial.com.au",
  linkedin: "https://www.linkedin.com/in/moe-elsayyed/",
  location: "Melbourne, VIC",
} as const;

export const STATS = [
  { value: "500+", label: "Clients helped" },
  { value: "65+", label: "Lenders on panel" },
  { value: "4+", label: "Years in lending" },
] as const;

export const SERVICES = [
  {
    slug: "home-loans",
    title: "Home Loans",
    formValue: "Home Loan",
    desc: "Owner-occupier and investment loans, compared across 65+ lenders and structured around your goals.",
  },
  {
    slug: "refinancing",
    title: "Refinancing",
    formValue: "Refinancing",
    desc: "A review of your current rate and structure — and a switch if there is a better deal available.",
  },
  {
    slug: "first-home-buyers",
    title: "First Home Buyers",
    formValue: "First Home Buyer",
    desc: "Clear guidance on grants, guarantees and lender options so you can buy sooner, with confidence.",
  },
  {
    slug: "vehicle-finance",
    title: "Vehicle Finance",
    formValue: "Vehicle Finance",
    desc: "New, used and commercial vehicles. Fast approvals with competitive rates for all credit profiles.",
  },
  {
    slug: "business-finance",
    title: "Business & Equipment",
    formValue: "Business Finance",
    desc: "Business loans, equipment and commercial lending, structured for your business at any stage.",
  },
  {
    slug: "specialist-lending",
    title: "Specialist Lending",
    formValue: "Credit Impaired Lending",
    desc: "Self-employed, complex income or past credit issues. Scenarios other brokers walk away from.",
  },
] as const;

export const LOAN_TYPES = [
  "Home Loan",
  "Refinancing",
  "First Home Buyer",
  "Vehicle Finance",
  "Business Finance",
  "Equipment Finance",
  "Personal Loan",
  "Credit Impaired Lending",
  "Not Sure Yet",
] as const;

export const LENDERS = [
  "ANZ",
  "CommBank",
  "NAB",
  "Westpac",
  "Macquarie",
  "Pepper Money",
  "Liberty",
  "Latitude",
  "Plenti",
  "Now Finance",
  "Rapid Finance",
  "Selfco",
] as const;

export const FAQS = [
  {
    q: "What happens on the first call?",
    a: "It is a free, no-obligation conversation. Moe asks about your goals, income and timeframe, explains your options in plain English and outlines the next steps. There is no pressure to proceed.",
  },
  {
    q: "How quickly can I get a decision?",
    a: "Most clients receive a lending decision within 24–48 hours of a complete application. Moe prepares and lodges the paperwork so the process moves quickly.",
  },
  {
    q: "Can you help if my credit history isn't perfect?",
    a: "Yes. Moe specialises in scenarios other brokers turn away — credit-impaired applicants, self-employed borrowers and complex income structures. With access to both major banks and specialist lenders, there is usually an option worth exploring.",
  },
  {
    q: "Do I need to be in Melbourne?",
    a: "No. Moe is based in Melbourne and works with clients in every state by phone, video and online — wherever you are in Australia.",
  },
  {
    q: "Which lenders do you work with?",
    a: "Moe's panel includes more than 65 lenders, from the major banks to specialist and non-bank lenders, so you get genuine choice rather than one bank's products.",
  },
  {
    q: "Do you speak languages other than English?",
    a: "Yes — Moe is bilingual in English and Arabic.",
  },
] as const;
