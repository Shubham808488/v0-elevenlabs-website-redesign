const companies = [
  "The Washington Post",
  "Storytel",
  "HarperCollins",
  "Paradox Interactive",
  "Vodafone",
  "Deutsche Telekom",
  "Toyota",
  "Bloomberg",
  "Salesforce",
  "Twilio",
  "Shopify",
  "Uber",
];

export function TrustedBy() {
  return (
    <section className="relative overflow-hidden border-y-3 border-foreground py-8 bg-chart-2">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-6 text-center text-sm font-bold uppercase tracking-widest text-foreground">
          Trusted by leading enterprises worldwide
        </p>
      </div>
      <div className="relative">
        <div className="flex animate-marquee">
          {[...companies, ...companies].map((company, i) => (
            <div
              key={`${company}-${i}`}
              className="flex shrink-0 items-center px-8"
            >
              <span className="whitespace-nowrap text-lg font-bold text-foreground uppercase tracking-wide">
                {company}
              </span>
              <span className="ml-8 text-foreground">◆</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
