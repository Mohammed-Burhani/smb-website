import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { portfolio } from "../lib/homeContent";

export default function ProductsSection() {
  return (
    <section
      aria-labelledby="home-products-title"
      className="w-full bg-[#F0F4FC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-16">
        <div className="mx-auto mb-10 max-w-5xl text-center sm:mb-12">
          <h2
            id="home-products-title"
            className="text-balance text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#151C50]"
          >
            Industrial Pipe Fittings and Steel Products
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Our industrial product range is grouped into four categories.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {portfolio.map((category) => (
              <article
                key={category.slug}
                className="flex flex-col overflow-hidden rounded-lg border border-[#E3E8F1] bg-white shadow-[0_8px_28px_rgba(21,28,80,0.06)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F3F3F3]">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    unoptimized
                    sizes="(min-width: 1600px) 720px, (min-width: 768px) 48vw, 100vw"
                    className={category.slug === "custom-fabricated-steel-components-cs-ss" ? "object-cover" : "object-contain"}
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
                  <h3 className="text-xl font-bold leading-snug text-[#151C50] sm:text-2xl">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {category.description}
                  </p>

                  {category.types && (
                    <ul className="mt-4 space-y-2 pl-5 text-base leading-relaxed text-slate-600 marker:text-[#2E3887] list-disc">
                      {category.types.map((type) => (
                        <li key={type.name}>
                          <strong className="font-semibold text-[#151C50]">{type.name}</strong>, {type.description}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto pt-6">
                    <Link
                      href={`/products/${category.slug}`}
                      aria-label={`Explore ${category.title}`}
                      className="inline-flex items-center gap-2 font-semibold text-[#151C50] transition-colors hover:text-[#2E3887] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151C50]"
                    >
                      Explore products
                      <ArrowRight aria-hidden="true" className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </article>
          ))}
        </div>

        <div className="mt-10 text-center sm:mt-12">
          <Link
            href="/products"
            className="inline-flex min-h-13 items-center justify-center gap-3 rounded-md bg-[#151C50] px-8 py-3.5 font-semibold text-white transition-colors hover:bg-[#2E3887] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151C50]"
          >
            View All Products
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
