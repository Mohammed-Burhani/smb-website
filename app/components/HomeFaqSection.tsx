import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { homeFaqs } from "../lib/homeContent";

export default function HomeFaqSection() {
  return (
    <section aria-labelledby="home-faq-title" className="w-full bg-[#F0F4FC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-16">
        <h2 id="home-faq-title" className="text-center text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#151C50]">Frequently Asked Questions</h2>
        <div className="mt-8 space-y-3 sm:mt-10">
          {homeFaqs.map(({ question, answer }, index) => (
            <details key={question} className="group overflow-hidden rounded-lg border border-[#E3E8F1] bg-white">
              <summary className="cursor-pointer list-none p-5 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2E3887] sm:px-6 [&::-webkit-details-marker]:hidden">
                <h3 className="flex items-center justify-between gap-4 text-base font-bold leading-snug text-[#151C50] sm:text-lg">
                  {question}
                  <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-[#2E3887] transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </h3>
              </summary>
              <div className="border-t border-[#E3E8F1] px-5 pb-5 pt-4 text-base leading-relaxed text-slate-600 sm:px-6">
                <p>
                  {index === 2 ? (
                    <>We offer 45° and 90° elbows, along with Long Radius and Short Radius options. See the <Link href="/products/seamless-pipe-elbows-cs-ss" className="font-semibold underline underline-offset-4">elbow specifications</Link> for details.</>
                  ) : index === 6 ? (
                    <>Use the <Link href="/contact" className="font-semibold underline underline-offset-4">enquiry form</Link>, call <a href="tel:+919940485711" className="font-semibold underline underline-offset-4">+91 99404 85711</a> or email <a href="mailto:yusuf@smbfittingindustry.com" className="break-words font-semibold underline underline-offset-4">yusuf@smbfittingindustry.com</a>.</>
                  ) : answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
