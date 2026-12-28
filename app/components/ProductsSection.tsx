import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { sanityFetch, urlFor } from "../lib/sanity";
import { productsListQuery } from "../lib/queries";
import type { SanityProductListItem } from "../lib/types";

export const revalidate = 0;

interface PortfolioCategory {
  slug: string;
  title: string;
  imageAlt: string;
  description: string;
  types?: { name: string; description: string }[];
}

// Homepage-specific editorial copy; product images and detail pages remain CMS-managed.
const portfolio: PortfolioCategory[] = [
  {
    slug: "seamless-pipe-elbows-cs-ss",
    title: "Seamless Pipe Elbows (CS/SS)",
    imageAlt: "Close-up of a curved seamless steel pipe elbow",
    description:
      "Elbows change the direction of a pipeline. We offer carbon steel and stainless steel seamless elbows in 45° and 90° types, with Long Radius and Short Radius options. A long radius elbow gives a gentler turn, while a short radius elbow suits tighter spaces.",
  },
  {
    slug: "seamless-pipe-fittings",
    title: "Seamless Pipe Fittings: Tees and Reducers",
    imageAlt: "Steel tee fittings arranged on a workshop table",
    description:
      "A seamless fitting has no welded seam along its body. Our seamless tees and pipe reducers are made in carbon steel and stainless steel:",
    types: [
      { name: "Equal Tees", description: "with the branch the same size as the main line." },
      { name: "Reducing Tees", description: "with a branch size different from the main line." },
      { name: "Concentric Reducers", description: "which join two pipe sizes on a common centreline." },
      { name: "Eccentric Reducers", description: "which join two pipe sizes with offset centrelines." },
    ],
  },
  {
    slug: "steel-pipes-and-structural-sections-cs-ss",
    title: "Steel Pipes & Structural Sections (CS/SS)",
    imageAlt: "Stacked round steel pipes and square hollow sections in a warehouse",
    description:
      "This category covers Seamless Steel Pipes, Welded Steel Pipes, Square Hollow Sections and Rectangular Hollow Sections. Explore our steel pipes and structural sections for pipeline, fabrication and structural work.",
  },
  {
    slug: "custom-fabricated-steel-components-cs-ss",
    title: "Custom Fabricated Steel Components (CS/SS)",
    imageAlt: "Worker machining a steel part with sparks flying",
    description:
      "When a standard part does not fit your layout, we make custom fabricated steel components to your project requirement. These include custom pipe fittings, structural fabrication components, industrial assembly components and specialised steel connectors.",
  },
];

export default async function ProductsSection() {
  const products = await sanityFetch<SanityProductListItem[]>({
    query: productsListQuery,
    tags: ["product"],
  });

  const productsBySlug = new Map(products.map((product) => [product.slug, product]));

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
          {portfolio.map((category) => {
            const product = productsBySlug.get(category.slug);
            if (!product) return null;

            return (
              <article
                key={product._id}
                className="flex flex-col overflow-hidden rounded-lg border border-[#E3E8F1] bg-white shadow-[0_8px_28px_rgba(21,28,80,0.06)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#E9EDF5]">
                  <Image
                    src={urlFor(product.listingImage).width(1200).height(675).url()}
                    alt={category.imageAlt}
                    fill
                    sizes="(min-width: 1600px) 720px, (min-width: 768px) 48vw, 100vw"
                    className="object-cover"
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
                      href={`/products/${product.slug}`}
                      aria-label={`Explore ${category.title}`}
                      className="inline-flex items-center gap-2 font-semibold text-[#151C50] transition-colors hover:text-[#2E3887] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151C50]"
                    >
                      Explore products
                      <ArrowRight aria-hidden="true" className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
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
