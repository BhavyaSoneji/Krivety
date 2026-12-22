const developers = [
  { name: 'Bhavya Soneji', image: 'https://github.com/BhavyaSoneji.png?size=160', github: 'https://github.com/BhavyaSoneji', email: 'bhavyasoneji1@gmail.com' },
  { name: 'Jammy Bera', image: 'https://github.com/JammyBera.png?size=160', github: 'https://github.com/JammyBera', email: 'jammypatel777@gmail.com' },
];

export function DeveloperCredits() {
  return (
    <section id="website-credits" className="scroll-mt-24 bg-[#e9edef] py-10 md:py-14" aria-labelledby="website-credits-heading">
      <div className="wrap">
        <h2 id="website-credits-heading" className="text-balance text-4xl font-medium tracking-[-.05em] md:text-5xl">Website credits.</h2>
        <p className="mt-3 text-sm text-ink/60">Design and development by</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-8">
          {developers.map((developer) => (
            <div key={developer.name} className="flex min-h-28 items-center gap-5 border-y border-ink/15 py-4 text-ink">
              <img src={developer.image} alt="" loading="lazy" decoding="async" width="80" height="80" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-medium tracking-[-.03em] md:text-2xl">{developer.name}</h3>
                <a href={`mailto:${developer.email}`} className="mt-1 block w-fit break-all text-sm text-ink/65 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue">{developer.email}</a>
                <a href={developer.github} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-blue underline decoration-blue/30 underline-offset-4 transition-colors hover:decoration-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue">GitHub profile ↗</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
