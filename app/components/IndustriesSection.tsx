import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const images = [
  { label: "Oil & Gas", src: "/home/oil-gas.png", alt: "Silhouette of oil and gas installations" },
  { label: "Infrastructure", src: "/home/infrastructure.png", alt: "Cranes and steel framework at an infrastructure site" },
  { label: "Engineering", src: "/home/engineering.png", alt: "Machinery inside an engineering workshop" },
];

const industries = [
  { title: "Oil & Gas", description: "elbows and fittings for pipeline routing and flow control." },
  { title: "Engineering", description: "steel components for custom structures and assemblies." },
  { title: "Manufacturing", description: "piping and structural steel for plant infrastructure." },
  { title: "Mechanical", description: "fittings for piping networks, fluid systems and equipment connections." },
  { title: "Structural", description: "hollow sections and fabricated parts for frameworks and supports." },
];

export default function IndustriesSection() {
  return (
    <section aria-labelledby="home-industries-title" className="w-full bg-[#F0F4FC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 id="home-industries-title" className="text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#151C50]">Industries We Serve</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">Our fittings, pipes and fabricated components are used in industrial plants, pipeline installations and infrastructure projects.</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:gap-6">
          {images.map((item) => (
            <figure key={item.label} className="relative isolate aspect-[16/9] overflow-hidden rounded-lg bg-[#151C50]">
              <Image src={item.src} alt={item.alt} fill unoptimized sizes="(min-width: 768px) 31vw, 100vw" className="-z-10 object-cover" />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/75 via-black/20 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-lg font-semibold text-white sm:text-xl">{item.label}</figcaption>
            </figure>
          ))}
        </div>

        <ul className="mt-8 grid gap-x-10 gap-y-4 rounded-lg border border-[#E3E8F1] bg-white p-5 sm:grid-cols-2 sm:p-8 lg:p-10">
          {industries.map(({ title, description }) => (
            <li key={title} className="flex gap-3 text-base leading-relaxed text-slate-600">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#2E3887]" />
              <span><strong className="font-semibold text-[#151C50]">{title}:</strong> {description}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 text-center">
          <Link href="/industries" className="inline-flex items-center gap-2 font-semibold text-[#151C50] underline decoration-[#2E3887]/50 underline-offset-4 transition-colors hover:text-[#2E3887] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151C50]">
            See how we support different industrial sectors.
            <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
