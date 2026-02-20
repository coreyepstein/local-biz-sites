#!/usr/bin/env npx tsx
/**
 * Validate a business config for completeness before build.
 *
 * Usage:
 *   npx tsx scripts/validate-config.ts                    # validates src/config/site.ts
 *   npx tsx scripts/validate-config.ts examples/salon.ts  # validates specific config
 */

import { join, resolve } from "path";

interface ValidationError {
  field: string;
  message: string;
  severity: "error" | "warning";
}

async function loadConfig(path: string) {
  const fullPath = resolve(path);
  const mod = await import(fullPath);
  return mod.config || mod.siteConfig || mod.default;
}

function validate(config: Record<string, unknown>): ValidationError[] {
  const errors: ValidationError[] = [];

  function required(field: string, label?: string) {
    const value = field.split(".").reduce((obj: unknown, key) => {
      if (obj && typeof obj === "object") return (obj as Record<string, unknown>)[key];
      return undefined;
    }, config);

    if (value === undefined || value === null || value === "") {
      errors.push({
        field,
        message: `${label || field} is required`,
        severity: "error",
      });
    }
  }

  function warn(field: string, message: string) {
    const value = field.split(".").reduce((obj: unknown, key) => {
      if (obj && typeof obj === "object") return (obj as Record<string, unknown>)[key];
      return undefined;
    }, config);

    if (value === undefined || value === null || value === "") {
      errors.push({ field, message, severity: "warning" });
    }
  }

  // Core identity
  required("name", "Business name");
  required("tagline", "Tagline");
  required("description", "Description");
  required("category", "Business category");

  // Contact
  required("phone", "Phone number");
  required("email", "Email address");
  required("address.street", "Street address");
  required("address.city", "City");
  required("address.state", "State");
  required("address.zip", "ZIP code");

  // Hours
  if (!config.hours || typeof config.hours !== "object" || Object.keys(config.hours as object).length === 0) {
    errors.push({
      field: "hours",
      message: "At least one set of hours is required",
      severity: "error",
    });
  }

  // Content
  required("about", "About section text");

  // Services
  const services = config.services as Array<{ name: string; description: string }> | undefined;
  if (!services || !Array.isArray(services) || services.length === 0) {
    errors.push({
      field: "services",
      message: "At least one service is required",
      severity: "error",
    });
  } else {
    services.forEach((s, i) => {
      if (!s.name) {
        errors.push({
          field: `services[${i}].name`,
          message: `Service ${i + 1} is missing a name`,
          severity: "error",
        });
      }
      if (!s.description) {
        errors.push({
          field: `services[${i}].description`,
          message: `Service ${i + 1} is missing a description`,
          severity: "error",
        });
      }
    });
  }

  // Testimonials
  const testimonials = config.testimonials as Array<{ name: string; text: string; rating: number }> | undefined;
  if (!testimonials || !Array.isArray(testimonials) || testimonials.length === 0) {
    errors.push({
      field: "testimonials",
      message: "At least one testimonial is required",
      severity: "error",
    });
  } else {
    testimonials.forEach((t, i) => {
      if (!t.name) {
        errors.push({
          field: `testimonials[${i}].name`,
          message: `Testimonial ${i + 1} is missing a name`,
          severity: "error",
        });
      }
      if (!t.text) {
        errors.push({
          field: `testimonials[${i}].text`,
          message: `Testimonial ${i + 1} is missing text`,
          severity: "error",
        });
      }
      if (!t.rating || t.rating < 1 || t.rating > 5) {
        errors.push({
          field: `testimonials[${i}].rating`,
          message: `Testimonial ${i + 1} rating must be 1-5`,
          severity: "error",
        });
      }
    });
  }

  // Theme
  const validThemes = ["warm", "modern", "clean"];
  if (!config.theme || !validThemes.includes(config.theme as string)) {
    errors.push({
      field: "theme",
      message: `Theme must be one of: ${validThemes.join(", ")}`,
      severity: "error",
    });
  }

  // Optional but recommended
  warn("ctaText", "CTA button text is recommended for conversion");
  warn("heroImage", "Hero image URL is recommended for visual impact");
  warn("socialLinks", "Social media links are recommended");
  warn("seoTitle", "Custom SEO title is recommended");
  warn("seoDescription", "Custom SEO description is recommended");

  return errors;
}

async function main() {
  const configPath = process.argv[2] || "src/config/site.ts";
  const rootDir = join(import.meta.dirname || __dirname, "..");
  const fullPath = join(rootDir, configPath);

  console.log(`Validating: ${configPath}\n`);

  try {
    const config = await loadConfig(fullPath);
    if (!config) {
      console.error("Error: Could not find config export (expected: config, siteConfig, or default)");
      process.exit(1);
    }

    const errors = validate(config);
    const criticalErrors = errors.filter((e) => e.severity === "error");
    const warnings = errors.filter((e) => e.severity === "warning");

    if (criticalErrors.length > 0) {
      console.log("ERRORS:");
      criticalErrors.forEach((e) => {
        console.log(`  [x] ${e.field}: ${e.message}`);
      });
      console.log();
    }

    if (warnings.length > 0) {
      console.log("WARNINGS:");
      warnings.forEach((e) => {
        console.log(`  [!] ${e.field}: ${e.message}`);
      });
      console.log();
    }

    if (criticalErrors.length === 0) {
      console.log(`PASS - Config is valid (${warnings.length} warning${warnings.length !== 1 ? "s" : ""})`);
      console.log(`  Business: ${config.name}`);
      console.log(`  Category: ${config.category}`);
      console.log(`  Theme: ${config.theme}`);
      console.log(`  Services: ${(config.services as unknown[])?.length || 0}`);
      console.log(`  Testimonials: ${(config.testimonials as unknown[])?.length || 0}`);
    } else {
      console.log(`FAIL - ${criticalErrors.length} error${criticalErrors.length !== 1 ? "s" : ""} found`);
      process.exit(1);
    }
  } catch (err) {
    console.error(`Error loading config: ${(err as Error).message}`);
    process.exit(1);
  }
}

main();
