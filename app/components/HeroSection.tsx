import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative isolate flex min-h-[36rem] w-full items-center overflow-hidden bg-[#151C50] sm:min-h-[38rem] lg:min-h-[39rem]"
    >
      {/* Keep the existing video, with a still image for reduced motion and loading. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[url('/home/banner.png')] bg-cover bg-center"
      >
        <video
          aria-hidden="true"
          autoPlay
          loop
          muted
          playsInline
          poster="/home/banner.png"
          className="h-full w-full object-cover motion-reduce:hidden"
        >
          <source src="/videos/video-1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-linear-to-r from-[#101633]/95 via-[#101633]/85 to-[#101633]/55 lg:via-[#101633]/75 lg:to-[#101633]/20" />
      </div>

      <div className="mx-auto w-full max-w-[1600px] px-6 pb-28 pt-16 sm:px-8 sm:pb-32 sm:pt-20 lg:px-16">
        <div className="max-w-[52rem]">
          <h1
            id="home-hero-title"
            className="max-w-[48rem] text-[clamp(2.35rem,5vw,4.25rem)] font-bold leading-[1.08] tracking-[-0.035em] text-white"
          >
            Pipe Fittings Manufacturer &amp; Supplier in Chennai
          </h1>

          <p className="mt-6 max-w-[43rem] text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl">
            SMB Fitting Industry manufactures and supplies seamless pipe elbows, tees, reducers,
            steel pipes, structural sections and custom fabricated components for industrial buyers.
            Send us your sizes, material and quantity, and our Tondiarpet team will take up your
            requirement.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-13 items-center justify-center gap-3 rounded-md bg-white px-6 py-3.5 font-semibold text-[#151C50] shadow-sm transition-colors hover:bg-[#E9EDF7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Request a Quote
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
            <a
              href="tel:+919940485711"
              aria-label="Contact our team by phone"
              className="inline-flex min-h-13 items-center justify-center gap-3 rounded-md border border-white/70 bg-white/5 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Phone aria-hidden="true" className="h-5 w-5" />
              Contact Our Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
