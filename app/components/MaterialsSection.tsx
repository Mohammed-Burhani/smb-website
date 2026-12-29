const specifications = [
  ["Seamless pipe elbows", "ASTM A234, ASTM A403", '½" to 24"', "SCH 10, 40, 80", "Butt-weld"],
  ["Tees and reducers", "ASTM A234, ASTM A403", '½" to 24"', "SCH 10, 40, 80", "Butt-weld"],
  ["Steel pipes", "ASTM A106, ASTM A53, ASTM A312", '½" to 24"', "SCH 10, 40, 80", "Seamless or welded"],
  ["Custom components", "As per client requirement / ASTM standards", "Custom sizes", "As per project specification", "Seamless or welded fabrication"],
];

export default function MaterialsSection() {
  return (
    <section aria-labelledby="home-materials-title" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-16">
        <h2 id="home-materials-title" className="max-w-5xl text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#151C50]">
          Carbon Steel and Stainless Steel Pipe Fittings
        </h2>
        <p className="mt-5 max-w-5xl text-base leading-relaxed text-slate-600 lg:text-lg">
          All four product categories are available in Carbon Steel (CS) and Stainless Steel (SS). Standards, sizes and schedules differ by product, as summarised below. A schedule (SCH) is a designation for wall thickness; the actual thickness depends on the pipe size and schedule. Butt-weld joints are made by aligning two ends and welding them together.
        </p>

        <div className="mt-8 overflow-hidden rounded-lg border border-[#DCE3F0]">
          <div className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2E3887]" tabIndex={0} role="region" aria-label="Product material and specification table">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm leading-relaxed sm:text-base">
              <caption className="sr-only">Materials and specifications by product category</caption>
              <thead className="bg-[#151C50] text-white">
                <tr>
                  {['Product category', 'Standards', 'Size range', 'Schedule', 'Connection / type'].map((heading) => (
                    <th key={heading} scope="col" className="px-4 py-4 font-semibold lg:px-6">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {specifications.map(([category, ...values]) => (
                  <tr key={category} className="border-t border-[#E3E8F1] odd:bg-white even:bg-[#F0F4FC]/70">
                    <th scope="row" className="px-4 py-5 align-top font-semibold text-[#151C50] lg:px-6">{category}</th>
                    {values.map((value, index) => (
                      <td key={index} className="px-4 py-5 align-top text-slate-600 lg:px-6">{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-6 space-y-3 text-base leading-relaxed text-slate-600 lg:text-lg">
          <p>Surface finishes include black, pickled and polished. Please confirm the required combination of material, size and finish in your enquiry.</p>
          <p>If your project calls for Alloy Steel, Low Temperature Steel, Copper Nickel or High Tensile Steel, send us the specification so we can confirm availability for that product.</p>
        </div>
      </div>
    </section>
  );
}
