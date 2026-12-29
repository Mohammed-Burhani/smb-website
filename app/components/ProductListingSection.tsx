import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { hubCategories } from "../lib/productsHubContent";

export default function ProductListingSection() {
  return (
      <section aria-labelledby="product-range-title" className="w-full bg-[#F0F4FC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-4xl text-center">
            <h2 id="product-range-title" className="text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#151C50]">
              Our Product Range
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Whether you are sourcing parts for a pipeline or sections for a framework, start with the category that matches your requirement. All four categories are manufactured in-house in Carbon Steel and Stainless Steel.
            </p>
          </div>
          <h2 id="product-categories-title" className="mx-auto mt-8 max-w-4xl text-center text-xl font-bold leading-snug text-[#151C50] sm:mt-10 sm:text-2xl">
            Explore Our Product Categories
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:gap-8">
            {hubCategories.map((category) => (
              <article key={category.slug} className="flex flex-col overflow-hidden rounded-lg border border-[#E3E8F1] bg-white shadow-[0_8px_28px_rgba(21,28,80,0.06)]">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F3F3F3]">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    unoptimized
                    sizes="(min-width: 1600px) 720px, (min-width: 768px) 48vw, 100vw"
                    className={category.imageFit === "cover" ? "object-cover" : "object-contain"}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
                  <h3 className="text-xl font-bold leading-snug text-[#151C50] sm:text-2xl">{category.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">{category.description}</p>
                  {category.types && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-600 marker:text-[#2E3887]">
                      {category.types.map((type) => (
                        <li key={type.name}>
                          <strong className="font-semibold text-[#151C50]">{type.name}:</strong> {type.description}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-5 rounded-md bg-[#F0F4FC] p-4 text-sm leading-relaxed text-slate-700 sm:text-base">{category.enquiry}</p>
                  <div className="mt-auto pt-6">
                    <Link href={`/products/${category.slug}`} className="inline-flex items-center gap-2 font-semibold text-[#151C50] transition-colors hover:text-[#2E3887] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151C50]">
                      {category.linkLabel}
                      <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-10 text-center text-base text-slate-600 sm:text-lg">
            Need items from more than one category? <Link href="/contact" className="font-semibold text-[#151C50] underline decoration-[#2E3887]/50 underline-offset-4">Request a Quote</Link> with your complete list.
          </p>
        </div>
      </section>
  );
}
