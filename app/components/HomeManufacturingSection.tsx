import { ArrowRight, Boxes, Scissors, Workflow, Sparkles, Ruler, Truck } from "lucide-react";
import Link from "next/link";

const steps = [
  { icon: Boxes, text: "Raw material procurement and organised storage." },
  { icon: Scissors, text: "Precision cutting and shaping." },
  { icon: Workflow, text: "Controlled bending and product forming." },
  { icon: Sparkles, text: "Surface finishing and preparation." },
  { icon: Ruler, text: "Dimensional checks." },
  { icon: Truck, text: "Careful handling, inventory management and dispatch." },
];

export default function HomeManufacturingSection() {
  return (
    <section aria-labelledby="home-manufacturing-title" className="w-full bg-[#F0F4FC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 id="home-manufacturing-title" className="text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#151C50]">Our Manufacturing Capabilities</h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">Our in-house work follows a clear sequence:</p>
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {steps.map(({ icon: Icon, text }, index) => (
            <li key={text} className="flex items-center gap-4 rounded-lg border border-[#E3E8F1] bg-white px-5 py-5 shadow-[0_8px_28px_rgba(21,28,80,0.05)] sm:px-6">
              <span className="text-sm font-semibold tabular-nums text-[#2E3887]">{String(index + 1).padStart(2, "0")}</span>
              <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-[#F0F4FC]">
                <Icon aria-hidden="true" className="size-6 text-[#2E3887]" strokeWidth={1.6} />
              </div>
              <p className="font-semibold leading-relaxed text-[#151C50]">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-8 max-w-4xl text-center">
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">Skilled workmanship and an organised workflow help us keep products consistent from batch to batch.</p>
          <Link href="/about" className="mt-4 inline-flex items-center gap-2 font-semibold text-[#151C50] underline decoration-[#2E3887]/50 underline-offset-4 transition-colors hover:text-[#2E3887] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151C50]">
            See our approach to manufacturing <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
