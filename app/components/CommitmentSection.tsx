import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const checks = [
  "Material verification before processing.",
  "Dimensional accuracy checks.",
  "Surface finishing inspection.",
  "Batch-level consistency review.",
  "Structured storage and handling to help prevent surface damage.",
];

export default function CommitmentSection() {
  return (
    <section aria-labelledby="home-quality-title" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-16">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#F0F4FC] lg:aspect-auto lg:min-h-[440px] lg:self-stretch">
            <Image
              src="/home/commitment.png"
              alt="Digital caliper measuring a flanged steel pipe fitting"
              fill
              unoptimized
              sizes="(min-width: 1600px) 680px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover object-center"
            />
          </div>
          <div>
            <div className="mb-5 h-1 w-12 rounded-full bg-[#2E3887]" aria-hidden="true" />
            <h2 id="home-quality-title" className="text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#151C50]">
              Quality Assurance and Infrastructure
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 lg:text-lg">
              A fitting must match its specification before it reaches your site. We carry out quality checks during manufacturing and before dispatch:
            </p>
            <ul className="mt-5 space-y-3">
              {checks.map((check) => (
                <li key={check} className="flex items-start gap-3 text-base leading-relaxed text-slate-600 lg:text-lg">
                  <CheckCircle2 aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#2E3887]" />
                  {check}
                </li>
              ))}
            </ul>
            <Link href="/quality-infrastructure" className="mt-7 inline-flex items-center gap-2 font-semibold text-[#151C50] underline decoration-[#2E3887]/50 underline-offset-4 transition-colors hover:text-[#2E3887] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151C50]">
              Visit Quality &amp; Infrastructure to see our operational workflow.
              <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
