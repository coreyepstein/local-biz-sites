import type { BusinessConfig } from "@/config/business";
import type { themes } from "@/config/themes";

type Theme = (typeof themes)[keyof typeof themes];

export function Hero({
  config,
  theme,
}: {
  config: BusinessConfig;
  theme: Theme;
}) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-16">
      {/* Background gradient (replaces hero image when none provided) */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${theme.heroOverlay}`}
        style={{ background: config.heroImage ? undefined : undefined }}
      />
      {config.heroImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${config.heroImage})` }}
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${theme.heroOverlay}`}
          />
        </div>
      )}
      {!config.heroImage && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
      )}

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          {config.name}
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-4 font-light">
          {config.tagline}
        </p>
        <p className="text-base sm:text-lg text-white/70 mb-10 max-w-2xl mx-auto">
          {config.description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {config.ctaText && (
            <a
              href={config.ctaLink || `tel:${config.phone}`}
              className="bg-white text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              {config.ctaText}
            </a>
          )}
          <a
            href={`tel:${config.phone}`}
            className="text-white border border-white/30 px-8 py-4 rounded-lg text-lg hover:bg-white/10 transition-colors"
          >
            Call {config.phone}
          </a>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex items-center justify-center gap-8 text-white/60 text-sm">
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>5-Star Rated</span>
          </div>
          <div>|</div>
          <div>Serving {config.address.city}</div>
          <div className="hidden sm:block">|</div>
          <div className="hidden sm:block">
            {Object.keys(config.hours)[0]}: {Object.values(config.hours)[0]}
          </div>
        </div>
      </div>
    </section>
  );
}
