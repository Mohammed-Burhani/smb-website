export const productsHubUrl = "https://www.smbfittingindustry.com/products";
export const productsHubTitle = "Industrial Pipe Fittings in CS & SS | SMB Fitting Industry";
export const productsHubDescription =
  "Explore CS and SS elbows, tees, reducers, pipes and custom components from a Chennai manufacturer. Pan India delivery. Request a quote today.";

interface HubCategory {
  slug: string;
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  types?: { name: string; description: string }[];
  enquiry: string;
  linkLabel: string;
  imageFit?: "contain" | "cover";
}

// The brief's proposed WebP filenames have not been supplied. Reuse the
// corresponding assets already tracked in public/ rather than guessing paths.
export const hubCategories: HubCategory[] = [
  {
    slug: "seamless-pipe-elbows-cs-ss",
    title: "Seamless Pipe Elbows – CS/SS",
    image: "/home/prod-1.jpeg",
    imageAlt: "Seamless pipe elbows",
    description: "Elbows change the direction of a pipeline. The range includes:",
    types: [
      { name: "45° Elbows", description: "for a gradual change of direction." },
      { name: "90° Elbows", description: "for a right-angle turn." },
      { name: "Long Radius Elbows", description: "a wider bend for a smoother change of direction." },
      { name: "Short Radius Elbows", description: "a tighter bend for limited space." },
    ],
    enquiry: "When enquiring, state the angle, radius type, material, size and quantity.",
    linkLabel: "View CS and SS pipe elbows",
    imageFit: "contain",
  },
  {
    slug: "seamless-pipe-fittings",
    title: "Seamless Pipe Fittings – CS/SS",
    image: "/home/prod-2.png",
    imageAlt: "Seamless pipe tees and reducers",
    description: "Tees branch a pipeline, while reducers join two different pipe sizes.",
    types: [
      { name: "Equal Tee", description: "the branch is the same size as the main line." },
      { name: "Reducing Tee", description: "the branch size differs from the main line, usually smaller." },
      { name: "Concentric Reducer", description: "both ends share the same centre line." },
      { name: "Eccentric Reducer", description: "the centres are offset, so one side of the line can stay level." },
    ],
    enquiry: "When enquiring, state the fitting type, material, the size at each end and quantity.",
    linkLabel: "Explore tees and reducers",
    imageFit: "contain",
  },
  {
    slug: "steel-pipes-and-structural-sections-cs-ss",
    title: "Steel Pipes & Structural Sections – CS/SS",
    image: "/home/prod-3.png",
    imageAlt: "Steel pipes and hollow structural sections",
    description: "This category serves two different needs:",
    types: [
      { name: "Piping", description: "seamless steel pipes and welded steel pipes for pipelines." },
      { name: "Structures", description: "square and rectangular hollow sections for frames and supports." },
    ],
    enquiry: "When enquiring, state the product type, material, dimensions, length, quantity and application.",
    linkLabel: "View steel pipes and structural sections",
    imageFit: "contain",
  },
  {
    slug: "custom-fabricated-steel-components-cs-ss",
    title: "Custom Fabricated Steel Components – CS/SS",
    image: "/home/fabrication.png",
    imageAlt: "Steel component fabrication in progress",
    description: "For requirements that standard parts do not cover, this category includes custom pipe fittings, structural fabrication components, industrial assembly components and specialised steel connectors.",
    enquiry: "Send a drawing or dimensions, along with the material, quantity and intended application.",
    linkLabel: "Explore custom fabricated steel components",
    imageFit: "cover",
  },
];

export const hubFaqs = [
  {
    question: "What products does SMB Fitting Industry manufacture?",
    answer: "Pipe elbows, tees and reducers, steel pipes and hollow structural sections, and custom fabricated steel components.",
  },
  {
    question: "Which materials are available?",
    answer: "Carbon Steel (CS) and Stainless Steel (SS). State your choice for each item.",
  },
  {
    question: "Do you accept custom drawings and special sizes?",
    answer: "Yes. Attach or describe the drawing or dimensions, and mention the material, quantity and application.",
  },
  {
    question: "Do you accept bulk orders?",
    answer: "Yes. Share item-wise quantities and the delivery location.",
  },
  {
    question: "Do you deliver outside Chennai?",
    answer: "Yes, we offer Pan India delivery. Include your delivery location in the enquiry.",
  },
  {
    question: "Can I enquire about more than one product category?",
    answer: "Yes. List each item separately with its type, material, size and quantity.",
  },
  {
    question: "How can I request a quotation?",
    answer: "Use our enquiry page or call +91 99404 85711.",
  },
];

export const productsBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.smbfittingindustry.com/" },
    { "@type": "ListItem", position: 2, name: "Products", item: productsHubUrl },
  ],
};
