import { serviceSites, EMAIL } from "@/lib/data";

export const metadata = {
  title: "Selected Works — Sujata Khedekar",
  description: "A clean, curated look at service & consulting websites by Sujata Khedekar.",
};

function chunk(arr, size) {
  const rows = [];
  for (let i = 0; i < arr.length; i += size) rows.push(arr.slice(i, i + size));
  return rows;
}

export default function WorkPage() {
  const noScreenshotSites = new Set([
    "https://arabianpetroleum.co.in",
    "https://digicare.in",
  ]);
  const shotSrc = (href) => `/assets/shots/${href.replace(/^https?:\/\//, "").replace(/\./g, "-")}.webp`;

  return (
    <main className="min-h-screen bg-sky text-background">
      {/* Pill nav */}
      <div className="sticky top-4 z-50 px-5 sm:top-6 sm:px-8">
        <nav className="mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-full border border-background/10 bg-white/90 px-4 py-2.5 shadow-[0_8px_30px_rgba(32,39,34,0.08)] backdrop-blur sm:px-6 sm:py-3">
          <a href="/" className="shrink-0 text-base font-black tracking-tight text-background">
            Sujata<span className="text-orange">.</span>
          </a>
          <ul className="hidden items-center gap-1 text-sm font-medium text-background/70 md:flex">
            <li><a href="/" className="rounded-full px-3 py-1.5 transition hover:bg-background/5 hover:text-background">Home</a></li>
            <li><a href="/#about" className="rounded-full px-3 py-1.5 transition hover:bg-background/5 hover:text-background">About</a></li>
            <li><a href="/work" className="rounded-full bg-background/5 px-3 py-1.5 text-background">Work</a></li>
            <li><a href="/services-consulting" className="rounded-full px-3 py-1.5 transition hover:bg-background/5 hover:text-background">Services</a></li>
          </ul>
          <a
            href={`mailto:${EMAIL}`}
            className="shrink-0 rounded-full bg-background px-4 py-2 text-xs font-bold uppercase tracking-widest text-sky transition hover:bg-orange sm:px-5"
          >
            Contact
          </a>
        </nav>
      </div>

      {/* Heading */}
      <header className="mx-auto max-w-3xl px-5 pb-14 pt-20 text-center sm:px-8 sm:pb-20 sm:pt-28">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-background/45">
          13 selected websites
        </p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-background sm:text-6xl">
          My selected works
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-background/55 sm:text-lg">
          Discover service &amp; consulting websites I&apos;ve built: clean, fast
          and designed to earn trust. See for yourself why clients come back.
        </p>
      </header>

      {/* Grid — single full-bleed line crossing through the first row, outlined cards */}
      <section className="pb-24 sm:pb-32">
        {chunk(serviceSites, 2).map((row, rowIndex) => (
          <div key={rowIndex} className={rowIndex === 0 ? "relative" : ""}>
            {rowIndex === 0 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-px w-screen -translate-x-1/2 -translate-y-1/2 bg-background/70"
              />
            )}
            <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 sm:gap-10 sm:px-8 sm:py-16">
              {row.map(([name, href, category], i) => {
                const noShot = noScreenshotSites.has(href);
                return (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <div className="overflow-hidden rounded-2xl border-2 border-background bg-white transition-colors duration-300 group-hover:border-orange">
                      <div className="aspect-[1.5] w-full overflow-hidden bg-ivory">
                        {noShot ? (
                          <div className="flex h-full w-full items-center justify-center">
                            <span className="text-xl font-medium tracking-tight text-background/40">{name}</span>
                          </div>
                        ) : (
                          <img
                            src={shotSrc(href)}
                            alt={`${name} website preview`}
                            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                          />
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-background/40">
                          {category}
                        </span>
                        <h3 className="mt-1 truncate text-lg font-semibold text-background sm:text-xl">
                          {name}
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-background text-sm text-background transition group-hover:bg-background group-hover:text-sky"
                      >
                        ↗
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
