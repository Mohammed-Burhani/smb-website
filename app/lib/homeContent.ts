export const homeUrl = "https://www.smbfittingindustry.com/";
export const homeTitle = "Pipe Fittings Manufacturer & Supplier in Chennai | SMB";
export const homeDescription =
  "SMB Fitting Industry manufactures seamless elbows, tees, reducers, steel pipes and custom steel components in Tondiarpet, Chennai. Request a quote.";

// These images are shipped with the site in public/home. Keep the filenames
// (including their case and extensions) identical to the deployed assets.
export interface PortfolioCategory {
  slug: string;
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  types?: { name: string; description: string }[];
}

export const portfolio: PortfolioCategory[] = [
  {
    slug: "seamless-pipe-elbows-cs-ss",
    title: "Seamless Pipe Elbows (CS/SS)",
    image: "/home/prod-1.jpeg",
    imageAlt: "Close-up of a curved seamless steel pipe elbow",
    description:
      "Elbows change the direction of a pipeline. We offer carbon steel and stainless steel seamless elbows in 45° and 90° types, with Long Radius and Short Radius options. A long radius elbow gives a gentler turn, while a short radius elbow suits tighter spaces.",
  },
  {
    slug: "seamless-pipe-fittings",
    title: "Seamless Pipe Fittings: Tees and Reducers",
    image: "/home/prod-2.png",
    imageAlt: "Steel tees, reducers and assorted pipe fittings",
    description:
      "A seamless fitting has no welded seam along its body. Our seamless tees and pipe reducers are made in carbon steel and stainless steel:",
    types: [
      { name: "Equal Tees", description: "with the branch the same size as the main line." },
      { name: "Reducing Tees", description: "with a branch size different from the main line." },
      { name: "Concentric Reducers", description: "which join two pipe sizes on a common centreline." },
      { name: "Eccentric Reducers", description: "which join two pipe sizes with offset centrelines." },
    ],
  },
  {
    slug: "steel-pipes-and-structural-sections-cs-ss",
    title: "Steel Pipes & Structural Sections (CS/SS)",
    image: "/home/prod-3.png",
    imageAlt: "Stacked round steel pipes and square hollow sections",
    description:
      "This category covers Seamless Steel Pipes, Welded Steel Pipes, Square Hollow Sections and Rectangular Hollow Sections. Explore our steel pipes and structural sections for pipeline, fabrication and structural work.",
  },
  {
    slug: "custom-fabricated-steel-components-cs-ss",
    title: "Custom Fabricated Steel Components (CS/SS)",
    image: "/home/fabrication.png",
    imageAlt: "Worker fabricating a steel component with sparks flying",
    description:
      "When a standard part does not fit your layout, we make custom fabricated steel components to your project requirement. These include custom pipe fittings, structural fabrication components, industrial assembly components and specialised steel connectors.",
  },
];

export const homeFaqs = [
  {
    question: "What types of pipe fittings does SMB Fitting Industry manufacture?",
    answer: "We manufacture seamless elbows, equal and reducing tees, concentric and eccentric reducers, and custom pipe fittings.",
  },
  {
    question: "Are your fittings available in carbon steel and stainless steel?",
    answer: "Yes. Our elbows, tees, reducers and custom fittings are made in both carbon steel and stainless steel.",
  },
  {
    question: "Which seamless elbows are available?",
    answer: "We offer 45° and 90° elbows, along with Long Radius and Short Radius options. See the elbow specifications for details.",
  },
  {
    question: "Which sizes do you offer for elbows, tees and reducers?",
    answer: "The listed range is ½ inch to 24 inches. Mention the size and schedule you need when you enquire.",
  },
  {
    question: "Can you fabricate components from a drawing or project specification?",
    answer: "Yes. We take up custom fabrication based on project requirements. Share your drawing or specification with the enquiry.",
  },
  {
    question: "Where is SMB Fitting Industry located?",
    answer: "We are on Thiruvottiyur High Road, Tondiarpet, Chennai - 600081.",
  },
  {
    question: "How can I request a quotation?",
    answer: "Use the enquiry form, call +91 99404 85711 or email yusuf@smbfittingindustry.com.",
  },
];

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${homeUrl}#organization`,
      name: "SMB Fitting Industry",
      url: homeUrl,
      logo: `${homeUrl}logo.png`,
      image: `${homeUrl}logo.png`,
      description: "Manufacturer and supplier of industrial pipe fittings and steel components in Tondiarpet, Chennai.",
      telephone: "+91-99404-85711",
      email: "yusuf@smbfittingindustry.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "New No. 404/406, Thiruvottiyur High Road, Tondiarpet",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600081",
        addressCountry: "IN",
      },
      areaServed: { "@type": "City", name: "Chennai" },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: "+91-99404-85711",
        url: `${homeUrl}contact`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      url: homeUrl,
      name: "SMB Fitting Industry",
      publisher: { "@id": `${homeUrl}#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${homeUrl}#webpage`,
      url: homeUrl,
      name: homeTitle,
      isPartOf: { "@id": `${homeUrl}#website` },
      about: { "@id": `${homeUrl}#organization` },
    },
    {
      "@type": "ItemList",
      "@id": `${homeUrl}#product-categories`,
      name: "Product Categories",
      itemListElement: portfolio.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.slug === "seamless-pipe-fittings" ? "Seamless Pipe Fittings" : category.title,
        url: `${homeUrl}products/${category.slug}`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${homeUrl}#faq`,
      mainEntity: homeFaqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};
