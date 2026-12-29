import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section aria-labelledby="home-about-title" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-16">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#F0F4FC] lg:aspect-auto lg:min-h-[440px] lg:self-stretch">
            <Image
              src="/home/about.png"
              alt="Workers in safety vests beside stacked steel pipes"
              fill
              unoptimized
              sizes="(min-width: 1600px) 680px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover object-center"
            />
          </div>

          <div>
            <div className="mb-5 h-1 w-12 rounded-full bg-[#2E3887]" aria-hidden="true" />
            <h2
              id="home-about-title"
              className="text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#151C50]"
            >
              Industrial Pipe Fittings Manufacturer in Chennai
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed lg:text-lg">
              <p className="text-slate-600">
                SMB Fitting Industry is a manufacturer and direct supplier of industrial pipe fittings
                and steel components, based on Thiruvottiyur High Road in Tondiarpet, Chennai.
              </p>
              <p className="text-slate-600">
                We manufacture our listed product categories in-house, from raw material procurement
                through cutting, forming and finishing. If you are comparing steel pipe fittings
                manufacturers, this means you can discuss product type, material, size and fabrication
                needs directly with the maker.
              </p>
              <p className="text-slate-600">
                Our customers include procurement teams, engineering companies and pipeline contractors.
              </p>
            </div>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-[#151C50] underline decoration-[#2E3887]/50 underline-offset-4 transition-colors hover:text-[#2E3887] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151C50]"
            >
              Read more about SMB Fitting Industry and how we work
              <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
