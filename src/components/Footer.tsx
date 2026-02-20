import type { BusinessConfig } from "@/config/business";
import type { themes } from "@/config/themes";

type Theme = (typeof themes)[keyof typeof themes];

export function Footer({
  config,
}: {
  config: BusinessConfig;
  theme: Theme;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">
              {config.name}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {config.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a
                href="#services"
                className="block text-gray-400 hover:text-white text-sm transition-colors"
              >
                Services
              </a>
              <a
                href="#about"
                className="block text-gray-400 hover:text-white text-sm transition-colors"
              >
                About
              </a>
              <a
                href="#testimonials"
                className="block text-gray-400 hover:text-white text-sm transition-colors"
              >
                Reviews
              </a>
              <a
                href="#contact"
                className="block text-gray-400 hover:text-white text-sm transition-colors"
              >
                Contact
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-400 text-sm">
              <p>{config.address.street}</p>
              <p>
                {config.address.city}, {config.address.state}{" "}
                {config.address.zip}
              </p>
              <a
                href={`tel:${config.phone}`}
                className="block hover:text-white transition-colors"
              >
                {config.phone}
              </a>
              <a
                href={`mailto:${config.email}`}
                className="block hover:text-white transition-colors"
              >
                {config.email}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>
            &copy; {year} {config.name}. All rights reserved.
          </p>
          <p className="mt-2 text-gray-600">
            Website by{" "}
            <a
              href="https://keptwork.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition-colors"
            >
              Kept Work
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
