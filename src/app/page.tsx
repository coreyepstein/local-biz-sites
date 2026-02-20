import { siteConfig } from "@/config/site";
import { themes } from "@/config/themes";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  const theme = themes[siteConfig.theme];

  return (
    <main>
      <Navbar config={siteConfig} theme={theme} />
      <Hero config={siteConfig} theme={theme} />
      <Services config={siteConfig} theme={theme} />
      <About config={siteConfig} theme={theme} />
      <Testimonials config={siteConfig} theme={theme} />
      <Contact config={siteConfig} theme={theme} />
      <Footer config={siteConfig} theme={theme} />
    </main>
  );
}
