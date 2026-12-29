import { Archive, Blocks, ClipboardCheck, Factory, Handshake, MapPin, Truck } from "lucide-react";

const reasons = [
  { icon: Factory, title: "In-House Manufacturing Control", description: "We manufacture our listed product categories ourselves." },
  { icon: Blocks, title: "Direct Manufacturer and Supplier", description: "Discuss your requirement with the company that makes the product." },
  { icon: Archive, title: "Structured Inventory Management", description: "Organised storage supports orderly picking and dispatch." },
  { icon: ClipboardCheck, title: "Quality-Focused Production", description: "Material, dimensions and finish are checked during the process." },
  { icon: Truck, title: "Reliable Order Handling", description: "Orders move through a defined workflow from procurement to dispatch." },
  { icon: MapPin, title: "Chennai Presence", description: "Our Tondiarpet location keeps us close to local industrial buyers. If you are looking for pipe fittings suppliers in Chennai, you can contact or visit our team." },
  { icon: Handshake, title: "Customer-Focused Service", description: "We work from your specifications, including custom requirements." },
];

export default function HomeWhyChooseSection() {
  return (
    <section aria-labelledby="home-why-title" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-16">
        <h2 id="home-why-title" className="mx-auto max-w-4xl text-center text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#151C50]">Why Choose SMB Fitting Industry?</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {reasons.map(({ icon: Icon, title, description }) => (
            <article key={title} className="flex items-start gap-4 rounded-lg border border-[#E3E8F1] bg-[#F0F4FC]/60 p-5 sm:p-6 last:sm:col-span-2">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-white text-[#2E3887]">
                <Icon aria-hidden="true" className="size-6" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="text-lg font-bold leading-snug text-[#151C50]">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
