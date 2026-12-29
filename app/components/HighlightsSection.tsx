import Image from "next/image";

const highlights = [
  {
    icon: "/home/icons/in-house.svg",
    title: "In-House Manufacturing",
    description: "Our listed product categories are manufactured in-house.",
  },
  {
    icon: "/home/icons/quality-assured.svg",
    title: "Quality Checks",
    description: "Material and dimensions are checked from processing to dispatch.",
  },
  {
    icon: "/home/icons/timely-supply.svg",
    title: "Chennai Supply",
    description: "Supply support for Chennai and nearby industrial areas.",
  },
  {
    icon: "/home/icons/trusted-partnerships.svg",
    title: "B2B Focus",
    description: "Serving contractors, engineering companies and industrial buyers.",
  },
];

export default function HighlightsSection() {
  return (
    <section aria-labelledby="home-highlights-title" className="relative z-10 -mt-12 w-full sm:-mt-16">
      <h2 id="home-highlights-title" className="sr-only">
        Manufacturing and supply highlights
      </h2>
      <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {highlights.map((highlight) => (
            <article
              key={highlight.title}
              className="flex gap-4 rounded-lg border border-[#E3E8F1] bg-white p-5 shadow-[0_8px_28px_rgba(21,28,80,0.08)] sm:flex-col sm:gap-0 sm:p-6"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-[#F0F4FC] sm:mb-5">
                <Image src={highlight.icon} alt="" width={32} height={32} unoptimized className="h-8 w-8 object-contain" />
              </div>
              <div>
                <h3 className="text-lg font-bold leading-snug text-[#151C50]">{highlight.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{highlight.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
