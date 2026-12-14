const steps = [
  { title: "Request an estimate", text: "Explain the property and the service you need. Two short steps, no account." },
  { title: "Review your options", text: "After an assessment, a contractor would confirm the scope and give you a written quote." },
  { title: "Plan the work", text: "Agree on materials, timeline and next steps together, before anything is scheduled." },
];

export function Process() {
  return (
    <section className="section bg-linear-to-b from-[#f3f6f3] to-limestone" aria-labelledby="process-title">
      <div className="shell">
        <h2 id="process-title" className="title max-w-[17ch]">From the first conversation to the final walkthrough.</h2>
        <div className="relative mt-14 lg:mt-20">
          {/* The connecting line climbs to the ridge and comes down the other side. */}
          <svg viewBox="0 0 1200 170" preserveAspectRatio="none" className="hidden h-[11vw] max-h-42 w-full overflow-visible text-rust lg:block" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <defs><linearGradient id="roofline" x1="0" x2="1"><stop offset="0" stopColor="#f6b25c" /><stop offset=".35" stopColor="#e0633c" /><stop offset="1" stopColor="#a74a2e" stopOpacity=".25" /></linearGradient></defs>
            <path d="M6 164 416 6 1194 130" stroke="url(#roofline)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <path className="glint" d="M6 164 416 6 1194 130" stroke="#fff3df" strokeWidth="3" strokeLinecap="round" pathLength="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="grid gap-y-10 border-l-2 border-rust pl-7 lg:grid-cols-[34.2%_32.9%_32.9%] lg:border-0 lg:pl-0">
            {steps.map((step, i) => (
              <li key={step.title} className={`relative lg:pr-10 ${["lg:pt-8", "lg:-mt-[6.4vw]", "lg:-mt-[2.2vw]"][i]}`}>
                <span className="block text-[2.75rem] leading-none font-[300] tracking-[-0.04em] text-rust [font-stretch:100%]" aria-hidden="true">{i + 1}</span>
                <h3 className="subhead mt-4">{step.title}</h3>
                <p className="mt-2 max-w-[34ch] text-moss">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
