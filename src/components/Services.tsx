import type { BusinessConfig } from "@/config/business";
import type { themes } from "@/config/themes";

type Theme = (typeof themes)[keyof typeof themes];

export function Services({
  config,
  theme,
}: {
  config: BusinessConfig;
  theme: Theme;
}) {
  if (config.services.length === 0) return null;

  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our Services
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Everything you need, all in one place
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.services.map((service, i) => (
            <div
              key={i}
              className="group p-8 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl mb-6 flex items-center justify-center text-white text-xl font-bold"
                style={{ backgroundColor: theme.primary }}
              >
                {service.name.charAt(0)}
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.name}</h3>
              <p className="text-gray-500 leading-relaxed">
                {service.description}
              </p>
              {service.price && (
                <p
                  className="mt-4 text-lg font-semibold"
                  style={{ color: theme.primary }}
                >
                  {service.price}
                </p>
              )}
            </div>
          ))}
        </div>

        {config.ctaText && (
          <div className="text-center mt-12">
            <a
              href={config.ctaLink || `tel:${config.phone}`}
              className={`${theme.buttonBg} ${theme.buttonText} inline-block px-8 py-4 rounded-lg text-lg font-medium transition-colors`}
            >
              {config.ctaText}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
