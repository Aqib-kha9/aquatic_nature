/**
 * Deep-seed content module: FAQS.
 * --------------------------------
 * Sources (verbatim, zero-loss):
 *   - src/components/sections/FAQ.tsx   (faqData — 6 items, placement "home")
 *   - src/app/contact/page.tsx          (faqList — 4 items, placement "contact")
 *
 * The home FAQ items use { id, category, question, answer }; the contact
 * page items are uppercase-question Q&A pairs with no category. Both
 * shapes are preserved verbatim and tagged with their placement so
 * seed.ts can route them into the single "faqs" collection.
 *
 * Alias-free module — importable by Node (--experimental-strip-types)
 * and the Next.js runtime alike.
 */

export interface HomeFaq {
  id: number;
  category: string;
  question: string;
  answer: string;
}

export const homeFaqs: HomeFaq[] = [
  {
    id: 1,
    category: "Ecosystem Verticals",
    question: "What verticals operate under AQUATIC Nature Private Limited?",
    answer:
      "AQUATIC Nature Pvt. Ltd. operates 6 specialized vertical branches: AQUACONS (Consultancy & DPRs), AQUATIC AgriX (Internships & Youth Training), Aquatic Nature Bio Input (Sustainable Farming Inputs), Aquatic Finance Development (SHG & Women Enterprise Finance), Mahima ALF Enterprises (Food Processing), and AQUATIC AquaCare (Aquarium & Aquatic Health Solutions)."
  },
  {
    id: 2,
    category: "Consultancy & DPRs",
    question: "How can NGOs, FPOs, or government projects partner with AQUACONS?",
    answer:
      "AQUACONS provides comprehensive project advisory including Detailed Project Reports (DPRs), Concept Notes, SOPs, CSR implementation, and M&E studies. Organizations can contact our Bhopal office or email support@aquaticnature.in for project proposals."
  },
  {
    id: 3,
    category: "Internships & Training",
    question: "What is included in the AQUATIC AgriX Internship Program?",
    answer:
      "AQUATIC AgriX offers structured internship certification and field exposure for agriculture, aquaculture, and rural development students. Programs feature practical field experience, skill validation, and industry-recognized certification."
  },
  {
    id: 4,
    category: "Food Processing",
    question: "What is Mahima ALF Enterprises and what products do you offer?",
    answer:
      "Mahima ALF Enterprises is a women-led food processing unit under AQUATIC Nature. We produce 7+ nutrient-rich food products, ready-to-cook items, and local agro-based products with hygienic processing and quality packaging."
  },
  {
    id: 5,
    category: "Geographic Footprint",
    question: "Where is AQUATIC Nature located and what areas do you cover?",
    answer:
      "Our head office is in Bhopal, Madhya Pradesh (Shahpura Near Bansal Hospital , Bhopal 462016). We have active project footprints across Bundelkhand, Maihar, Airajpur, and 49+ districts in central India."
  },
  {
    id: 6,
    category: "Bio Inputs & AquaCare",
    question: "How can farmers or home/office owners buy Bio-Inputs or Aquarium Services?",
    answer:
      "For bio-fertilizers and organic soil conditioners, farmers can connect directly with our field advisory team. For aquarium design, maintenance, or fish health care, AQUATIC AquaCare provides customized solutions for homes, offices, and institutions."
  }
];

/** Right-side support strip rendered next to the home FAQ accordion. */
export const homeFaqSupport = {
  label: "AQUATIC Nature Support",
  line: "Bhopal • 0755-4481984"
} as const;

export interface ContactFaq {
  q: string;
  a: string;
}

export const contactFaqs: ContactFaq[] = [
  {
    q: "HOW CAN WE APPLY FOR AQUACONS CONSULTANCY OR DPR PREPARATION?",
    a: "You can submit your project details via the inquiry form selecting 'Project / Partnership Proposal' or directly call our Bhopal Regional HQ at 0755-4481984. Our techno-commercial team provides end-to-end support for government subsidy schemes and commercial aquaculture DPRs."
  },
  {
    q: "WHAT IS THE APPLICATION PROCESS FOR STUDENT INTERNSHIPS AT AGRIXA ACADEMY?",
    a: "Student internship programs are sponsored under the LIVOXA Foundation at AgriXa Career Academy, Bhopal. Select 'AQUATIC AgriX' in the vertical options to receive batch dates, eligibility criteria, and enrollment guidance."
  },
  {
    q: "HOW CAN DISTRIBUTORS PARTNER WITH NARIVA FOODS OR AQUATIC BIO-INPUTS?",
    a: "We welcome state-level super stockists, regional distributors, and FPO partners across Madhya Pradesh, Uttar Pradesh, Bihar, Chhattisgarh, Rajasthan, and Maharashtra. Please leave your district details in the contact message."
  },
  {
    q: "WHERE ARE YOUR PHYSICAL REGIONAL HEADQUARTERS LOCATED?",
    a: "Our primary Regional HQ is located at Shahpura Near Bansal Hospital , Bhopal 462016. Registered corporate offices operate out of Chhatarpur and Satna, supported by bio-incubation centers in Khajuraho and Kathi."
  }
];
