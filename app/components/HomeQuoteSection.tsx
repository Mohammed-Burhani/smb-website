import { ArrowRight, Check, Clock3, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

const requirements = [
  "Product type",
  "Material",
  "Size and schedule",
  "Required quantity",
  "Technical specifications or drawings, where applicable",
];

export default function HomeQuoteSection() {
  return (
    <section aria-labelledby="home-quote-title" className="relative isolate w-full overflow-hidden bg-[#151C50] py-16 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/home/cta.png')] bg-cover bg-center opacity-60" />
      <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-6 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-16">
        <div>
          <h2 id="home-quote-title" className="text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-white">Request a Quote for Industrial Pipe Fittings</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 lg:text-lg">Share your requirement with as much detail as you have. This helps our team understand it correctly:</p>
          <ul className="mt-5 grid gap-3 text-base leading-relaxed text-white sm:grid-cols-2 lg:text-lg">
            {requirements.map((item) => (
              <li key={item} className="flex items-start gap-3 last:sm:col-span-2">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-white/80" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link href="/contact" className="inline-flex min-h-13 items-center justify-center gap-3 rounded-md bg-white px-6 py-3.5 font-semibold text-[#151C50] transition-colors hover:bg-[#E9EDF7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Request a Quote <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
            <a href="tel:+919940485711" className="inline-flex min-h-13 items-center justify-center gap-3 rounded-md border border-white/70 bg-white/5 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <Phone aria-hidden="true" className="size-5" /> Contact Our Team
            </a>
          </div>
        </div>

        <address className="space-y-5 break-words rounded-lg border border-white/25 bg-white/10 p-6 not-italic text-white sm:p-8">
          <div className="flex gap-3">
            <Phone aria-hidden="true" className="mt-1 size-5 shrink-0" />
            <div><span className="block text-sm font-semibold text-white/80">Phone</span><a href="tel:+919940485711" className="font-semibold text-white hover:text-white hover:underline">+91 99404 85711</a></div>
          </div>
          <div className="flex gap-3">
            <Mail aria-hidden="true" className="mt-1 size-5 shrink-0" />
            <div className="min-w-0"><span className="block text-sm font-semibold text-white/80">Email</span><a href="mailto:yusuf@smbfittingindustry.com" className="break-words font-semibold text-white hover:text-white hover:underline">yusuf@smbfittingindustry.com</a></div>
          </div>
          <div className="flex gap-3">
            <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0" />
            <div><span className="block text-sm font-semibold text-white/80">Address</span>New No. 404/406, Thiruvottiyur High Road, Tondiarpet, Chennai - 600081, Tamil Nadu, India (opposite Jio Petrol Pump).</div>
          </div>
          <div className="flex gap-3">
            <Clock3 aria-hidden="true" className="mt-1 size-5 shrink-0" />
            <div><span className="block text-sm font-semibold text-white/80">Working hours</span>Monday to Saturday, 9:00 AM to 6:00 PM.</div>
          </div>
        </address>
      </div>
    </section>
  );
}
