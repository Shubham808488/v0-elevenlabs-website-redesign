const footerLinks = [
  {
    title: "Products",
    links: [
      "Text to Speech",
      "Voice Cloning",
      "AI Agents",
      "AI Music",
      "Sound Effects",
      "Dubbing",
    ],
  },
  {
    title: "Developers",
    links: ["API Docs", "SDKs", "Pricing", "Status", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Press", "Partners"],
  },
  {
    title: "Legal",
    links: ["Terms", "Privacy", "Cookie Policy", "Acceptable Use"],
  },
];

export function Footer() {
  return (
    <footer className="border-t-3 border-foreground px-6 py-16 bg-foreground">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="bg-primary border-3 border-card p-2">
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 text-foreground"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <rect x="3" y="2" width="3" height="20" rx="0" />
                  <rect x="10.5" y="6" width="3" height="12" rx="0" />
                  <rect x="18" y="4" width="3" height="16" rx="0" />
                </svg>
              </div>
              <span className="font-bold text-card uppercase tracking-tight">ElevenLabs</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground font-medium">
              The most advanced AI audio platform for creators, developers, and
              enterprises.
            </p>
            <div className="mt-5 flex gap-3">
              {["X", "GH", "LI", "YT"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="flex size-10 items-center justify-center border-3 border-card bg-card text-sm font-bold text-foreground transition-all hover:bg-primary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_white]"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Link Groups */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-bold text-card uppercase tracking-wide">
                {group.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground font-medium transition-colors hover:text-card hover:underline underline-offset-4"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t-3 border-muted-foreground pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground font-bold uppercase">
            &copy; {new Date().getFullYear()} ElevenLabs. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground font-bold uppercase">
            Powered by advanced AI research
          </p>
        </div>
      </div>
    </footer>
  );
}
