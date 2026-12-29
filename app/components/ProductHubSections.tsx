import {
  ArrowRight, CheckCircle2, ChevronDown, ChevronRight, ClipboardCheck, Clock3,
  Factory, FilePenLine, Handshake, Mail, MapPin, Package, Phone, Ruler, Truck,
  ListChecks, Boxes,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { hubFaqs } from "../lib/productsHubContent";

const container = "mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-16";
const heading = "text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#151C50]";
const paragraph = "text-base leading-relaxed text-slate-600 sm:text-lg";
const textLink = "inline-flex items-center gap-2 font-semibold text-[#151C50] underline decoration-[#2E3887]/50 underline-offset-4 transition-colors hover:text-[#2E3887] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151C50]";
const requirements = [
  "Product category and type",
  "Material: CS or SS",
  "Dimensions or drawing",
  "Quantity",
  "Delivery location",
  "Other relevant technical requirements",
];

function QuoteButtons({ dark = false, showNumber = true }: { dark?: boolean; showNumber?: boolean }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
      <Link href="/contact" className={`inline-flex min-h-13 items-center justify-center gap-3 rounded-md px-6 py-3.5 text-center font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${dark ? "bg-white text-[#151C50] hover:bg-[#E9EDF7] focus-visible:outline-white" : "bg-[#151C50] text-white hover:bg-[#2E3887] hover:text-white focus-visible:outline-[#151C50]"}`}>
        Request a Quote <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
      </Link>
      <a href="tel:+919940485711" className={`inline-flex min-h-13 items-center justify-center gap-3 rounded-md border px-6 py-3.5 text-center font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${dark ? "border-white/70 bg-white/5 text-white hover:bg-white/15 hover:text-white focus-visible:outline-white" : "border-[#151C50] text-[#151C50] hover:bg-[#F0F4FC] focus-visible:outline-[#151C50]"}`}>
        <Phone aria-hidden="true" className="size-5 shrink-0" />
        Call Our Team{showNumber ? ": +91 99404 85711" : ""}
      </a>
    </div>
  );
}

export function ProductHubBreadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-[#E3E8F1] bg-white">
      <ol className={`${container} flex items-center gap-2 py-3.5 text-sm text-slate-600`}>
        <li><Link href="/" className="font-medium text-[#2E3887] underline-offset-4 hover:underline">Home</Link></li>
        <li aria-hidden="true"><ChevronRight className="size-4 text-slate-500" /></li>
        <li aria-current="page" className="font-semibold text-[#151C50]">Products</li>
      </ol>
    </nav>
  );
}

export function ProductHubHero() {
  return (
    <section aria-labelledby="products-hero-title" className="relative isolate overflow-hidden bg-[#151C50]">
      <div className={`${container} grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-20`}>
        <div>
          <h1 id="products-hero-title" className="max-w-4xl text-[clamp(2.35rem,4.3vw,4rem)] font-bold leading-[1.1] tracking-[-0.035em] text-white">
            Industrial Pipe Fittings, Steel Pipes &amp; Structural Products
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl">
            SMB Fitting Industry is a manufacturer and supplier based in Tondiarpet, Chennai. Our Carbon Steel (CS) and Stainless Steel (SS) range covers four categories: pipe elbows, pipe fittings, steel pipes and structural sections, and custom fabricated components, with delivery across India.
          </p>
          <div className="mt-8"><QuoteButtons dark /></div>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[#F0F4FC] lg:aspect-auto lg:min-h-[350px] lg:self-stretch">
          <Image src="/products/banner.png" alt="Carbon steel and stainless steel industrial pipe fittings" fill unoptimized preload sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-center" />
        </div>
      </div>
    </section>
  );
}

export function ProductHubCustomOrders() {
  const options = [
    { title: "Custom product drawings", icon: FilePenLine },
    { title: "Special size requirements", icon: Ruler },
    { title: "Bulk orders", icon: Package },
  ];
  return (
    <section aria-labelledby="products-custom-title" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className={container}>
        <div className="max-w-4xl">
          <h2 id="products-custom-title" className={heading}>Custom Sizes, Drawings and Bulk Orders</h2>
          <p className={`mt-5 ${paragraph}`}>All four product categories are manufactured in-house, and we accept:</p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3 lg:gap-6">
          {options.map(({ title, icon: Icon }) => (
            <li key={title} className="flex items-center gap-4 rounded-lg border border-[#E3E8F1] bg-[#F0F4FC]/60 p-5 sm:p-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-white text-[#2E3887]"><Icon aria-hidden="true" className="size-6" strokeWidth={1.6} /></span>
              <span className="text-lg font-semibold leading-snug text-[#151C50]">{title}</span>
            </li>
          ))}
        </ul>
        <p className={`mt-7 max-w-5xl ${paragraph}`}>To help us understand your requirement, share your drawing or dimensions with the material, quantity and any technical conditions the part must meet. For bulk orders, list the quantity against each item.</p>
      </div>
    </section>
  );
}

export function ProductHubManufacturing() {
  const checks = [
    "Raw material procurement, handling and verification before processing, so that work starts with the intended material.",
    "Elbow bending, shaping and forming to produce the required profile.",
    "Surface finishing, followed by inspection of the finish.",
    "Dimensional accuracy checks, which matter for proper fit during installation.",
    "Production quality checks and batch-level consistency review, which help keep parts in an order uniform.",
    "Structured storage and handling to help protect finished products.",
  ];
  return (
    <section aria-labelledby="products-quality-title" className="w-full bg-[#F0F4FC] py-16 sm:py-20 lg:py-24">
      <div className={`${container} grid items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-20`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#E3E8F1] lg:aspect-auto lg:min-h-[460px] lg:self-stretch">
          <Image src="/quality/commitment.png" alt="Dimensional inspection of a steel pipe fitting with a digital caliper" fill unoptimized sizes="(min-width: 1600px) 680px, (min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
        <div>
          <div className="mb-5 h-1 w-12 rounded-full bg-[#2E3887]" aria-hidden="true" />
          <h2 id="products-quality-title" className={heading}>Manufacturing and Quality Focus</h2>
          <p className={`mt-5 ${paragraph}`}>Quality attention begins with the raw material and continues through to storage:</p>
          <ul className="mt-5 space-y-3">
            {checks.map((check) => (
              <li key={check} className="flex items-start gap-3 text-base leading-relaxed text-slate-600">
                <CheckCircle2 aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#2E3887]" />{check}
              </li>
            ))}
          </ul>
          <p className="mt-7 text-base leading-relaxed text-slate-600">
            Read more about <Link href="/about" className="font-semibold text-[#151C50] underline underline-offset-4">our company</Link> and our <Link href="/quality-infrastructure" className="font-semibold text-[#151C50] underline underline-offset-4">quality and infrastructure</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ProductHubIndustries() {
  const industries = [
    { label: "Oil & Gas", icon: "/industries/oil-gas.svg" },
    { label: "Engineering", icon: "/industries/engineering.svg" },
    { label: "Manufacturing", icon: "/industries/manufacturing.svg" },
    { label: "Mechanical work", icon: "/industries/mechanical.svg" },
    { label: "Structural applications", icon: "/industries/structural.svg" },
  ];
  return (
    <section aria-labelledby="products-industries-title" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className={container}>
        <div className="mx-auto max-w-4xl text-center">
          <h2 id="products-industries-title" className={heading}>Industries We Serve</h2>
          <p className={`mt-5 ${paragraph}`}>Piping and structural requirements arise in many kinds of industrial work. Our fittings, pipes, sections and fabricated components are relevant to:</p>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {industries.map(({ label, icon }) => (
            <li key={label} className="flex items-center gap-4 rounded-lg border border-[#E3E8F1] bg-[#F0F4FC]/60 p-5 lg:flex-col lg:text-center">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-md bg-white">
                <Image src={icon} alt="" width={32} height={32} unoptimized className="size-8 object-contain" />
              </div>
              <span className="font-semibold leading-snug text-[#151C50]">{label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center"><Link href="/industries" className={textLink}>See the industries we serve <ArrowRight aria-hidden="true" className="size-5 shrink-0" /></Link></div>
      </div>
    </section>
  );
}

export function ProductHubReasons() {
  const reasons = [
    { icon: Factory, title: "Deal with the maker", description: "you enquire directly with the manufacturer and supplier." },
    { icon: Boxes, title: "Combine your requirements", description: "fittings, pipes, sections and fabricated parts can go in one enquiry." },
    { icon: Handshake, title: "Order to your need", description: "share special sizes, drawings or bulk quantities." },
    { icon: ClipboardCheck, title: "Attention to fit", description: "dimensions and quality are checked during production." },
    { icon: Truck, title: "Supply beyond Chennai", description: "our Chennai operation delivers across India." },
  ];
  return (
    <section aria-labelledby="products-reasons-title" className="w-full bg-[#F0F4FC] py-16 sm:py-20 lg:py-24">
      <div className={container}>
        <h2 id="products-reasons-title" className={`${heading} text-center`}>Why Choose SMB Fitting Industry?</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {reasons.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex items-start gap-4 rounded-lg border border-[#E3E8F1] bg-white p-5 sm:p-6 last:sm:col-span-2">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-[#F0F4FC] text-[#2E3887]"><Icon aria-hidden="true" className="size-6" strokeWidth={1.6} /></span>
              <p className="text-base leading-relaxed text-slate-600"><strong className="font-semibold text-[#151C50]">{title}:</strong> {description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProductHubQuoteGuide() {
  return (
    <section aria-labelledby="products-quote-title" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className={container}>
        <div className="grid items-start gap-6 rounded-lg border border-[#E3E8F1] bg-[#F0F4FC]/60 p-6 sm:p-8 lg:grid-cols-[1fr_1fr] lg:gap-x-10 lg:p-12">
          <div>
            <h2 id="products-quote-title" className={heading}>How to Request a Quote</h2>
            <p className={`mt-5 ${paragraph}`}>Include these details in your enquiry:</p>
          </div>
          <ul className="grid gap-3 rounded-lg bg-white p-5 sm:grid-cols-2 sm:p-6 lg:row-span-2">
            {requirements.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-slate-700">
                <ListChecks aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#2E3887]" />{item}
              </li>
            ))}
          </ul>
          <div className="lg:col-start-1"><QuoteButtons /></div>
        </div>
      </div>
    </section>
  );
}

export function ProductHubFaq() {
  return (
    <section aria-labelledby="products-faq-title" className="w-full bg-[#F0F4FC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-16">
        <h2 id="products-faq-title" className={`${heading} text-center`}>Frequently Asked Questions</h2>
        <div className="mt-8 space-y-3 sm:mt-10">
          {hubFaqs.map(({ question, answer }, index) => (
            <details key={question} className="group overflow-hidden rounded-lg border border-[#E3E8F1] bg-white">
              <summary className="cursor-pointer list-none p-5 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2E3887] sm:px-6 [&::-webkit-details-marker]:hidden">
                <h3 className="flex items-center justify-between gap-4 text-base font-bold leading-snug text-[#151C50] sm:text-lg">
                  {question}<ChevronDown aria-hidden="true" className="size-5 shrink-0 text-[#2E3887] transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </h3>
              </summary>
              <div className="border-t border-[#E3E8F1] px-5 pb-5 pt-4 text-base leading-relaxed text-slate-600 sm:px-6">
                <p>{index === 6 ? <>Use our <Link href="/contact" className="font-semibold underline underline-offset-4">enquiry page</Link> or call <a href="tel:+919940485711" className="font-semibold underline underline-offset-4">+91 99404 85711</a>.</> : answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductHubFinalCta() {
  return (
    <section aria-labelledby="products-final-cta-title" className="relative isolate w-full overflow-hidden bg-[#151C50] py-16 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/home/cta.png')] bg-cover bg-center opacity-60" />
      <div className={`${container} grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}>
        <div>
          <h2 id="products-final-cta-title" className="text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-white">Share Your Product Requirement</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">Send your product list or drawing with material and quantity to start your enquiry.</p>
          <div className="mt-8"><QuoteButtons dark showNumber={false} /></div>
        </div>
        <address className="space-y-5 rounded-lg border border-white/25 bg-white/10 p-6 not-italic text-white sm:p-8">
          <div className="flex gap-3"><MapPin aria-hidden="true" className="mt-1 size-5 shrink-0" /><div><span className="block font-semibold text-white">SMB Fitting Industry</span>New No. 404/406, Thiruvottiyur High Road, Tondiarpet, Chennai – 600081, Tamil Nadu, India</div></div>
          <div className="flex gap-3"><Phone aria-hidden="true" className="mt-1 size-5 shrink-0" /><div><span className="block text-sm font-semibold text-white/80">Phone</span><a href="tel:+919940485711" className="font-semibold text-white hover:text-white hover:underline">+91 99404 85711</a></div></div>
          <div className="flex gap-3"><Mail aria-hidden="true" className="mt-1 size-5 shrink-0" /><div className="min-w-0"><span className="block text-sm font-semibold text-white/80">Email</span><a href="mailto:yusuf@smbfittingindustry.com" className="break-words font-semibold text-white hover:text-white hover:underline">yusuf@smbfittingindustry.com</a></div></div>
          <div className="flex gap-3"><Clock3 aria-hidden="true" className="mt-1 size-5 shrink-0" /><div><span className="block text-sm font-semibold text-white/80">Working hours</span>Monday–Saturday, 9 AM–6 PM</div></div>
        </address>
      </div>
    </section>
  );
}
