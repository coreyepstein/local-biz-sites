import type { BusinessConfig } from "@/config/business";
import type { themes } from "@/config/themes";

type Theme = (typeof themes)[keyof typeof themes];

export function About({
  config,
}: {
  config: BusinessConfig;
  theme: Theme;
}) {
  if (!config.about) return null;

  const paragraphs = config.about.split("\n").filter(Boolean);

  return (
    <section id="about" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            About {config.name}
          </h2>
        </div>

        <div className="space-y-6">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-gray-600 text-lg leading-relaxed">
              {p}
            </p>
          ))}
        </div>

        {/* Hours */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="font-serif text-2xl font-bold mb-6 text-center">
            Hours of Operation
          </h3>
          <div className="max-w-sm mx-auto space-y-3">
            {Object.entries(config.hours).map(([day, hours]) => (
              <div
                key={day}
                className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
              >
                <span className="font-medium text-gray-700">{day}</span>
                <span className="text-gray-500">{hours}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
