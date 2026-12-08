const WELCOME_BACK = "WELCOME BACK";

export default function WelcomeBack() {
  return (
    <main className="welcome-back-page relative flex min-h-screen items-center justify-center overflow-hidden bg-bg px-6 text-center">
      <div className="welcome-back-glow welcome-back-glow-left" aria-hidden="true" />
      <div className="welcome-back-glow welcome-back-glow-right" aria-hidden="true" />

      <section className="relative z-10">
        <p className="mb-5 text-xs font-bold tracking-[0.35em] text-emerald-600">
          FITNESSGEN
        </p>
        <h1 className="welcome-back-title text-4xl font-black tracking-[0.12em] text-deep-charcoal sm:text-6xl">
          {WELCOME_BACK.split("").map((character, index) => (
            <span
              key={`${character}-${index}`}
              className="welcome-back-letter"
              style={{ animationDelay: `${index * 85}ms` }}
            >
              {character === " " ? "\u00a0" : character}
            </span>
          ))}
        </h1>
        <p className="welcome-back-subtitle mt-6 text-base text-earth-taupe sm:text-lg">
          Ready to keep building your strongest self?
        </p>
      </section>
    </main>
  );
}
