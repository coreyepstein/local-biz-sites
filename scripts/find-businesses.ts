#!/usr/bin/env npx tsx
/**
 * Find local businesses in Denver/Boulder without websites.
 *
 * Usage:
 *   GOOGLE_MAPS_API_KEY=xxx npx tsx scripts/find-businesses.ts --category "dentist" --city "Denver, CO"
 *
 * Outputs JSON list of businesses with no website or just a Facebook page.
 * Results saved to scripts/results/{category}-{city}.json
 */

import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";

const API_KEY = process.env.GOOGLE_MAPS_API_KEY;
if (!API_KEY) {
  console.error("Error: Set GOOGLE_MAPS_API_KEY environment variable");
  console.error(
    "Get one at: https://console.cloud.google.com/apis/credentials"
  );
  console.error("Enable: Places API (New)");
  process.exit(1);
}

// Parse CLI args
const args = process.argv.slice(2);
function getArg(name: string, fallback: string): string {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

const category = getArg("category", "restaurant");
const city = getArg("city", "Denver, CO");
const radius = parseInt(getArg("radius", "10000")); // meters

interface Business {
  name: string;
  address: string;
  phone?: string;
  rating?: number;
  reviewCount?: number;
  website?: string;
  hasWebsite: boolean;
  googleMapsUrl: string;
  category: string;
  placeId: string;
}

async function searchPlaces(
  query: string,
  location: string
): Promise<Business[]> {
  // Step 1: Geocode the city to get coordinates
  const geoUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(location)}&key=${API_KEY}`;
  const geoRes = await fetch(geoUrl);
  const geoData = await geoRes.json();

  if (!geoData.results?.length) {
    console.error(`Could not geocode: ${location}`);
    return [];
  }

  const { lat, lng } = geoData.results[0].geometry.location;
  console.log(`Searching for "${query}" near ${location} (${lat}, ${lng})`);

  // Step 2: Text search for businesses
  const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query + " in " + location)}&location=${lat},${lng}&radius=${radius}&key=${API_KEY}`;

  const businesses: Business[] = [];
  let nextPageToken: string | undefined;
  let page = 0;

  do {
    const url = nextPageToken
      ? `${searchUrl}&pagetoken=${nextPageToken}`
      : searchUrl;

    // Google requires a short delay between page token requests
    if (nextPageToken) await sleep(2000);

    const res = await fetch(url);
    const data = await res.json();

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      console.error(`API error: ${data.status} - ${data.error_message || ""}`);
      break;
    }

    for (const place of data.results || []) {
      // Get details for website and phone
      const details = await getPlaceDetails(place.place_id);
      await sleep(200); // Rate limit

      const website = details?.website || "";
      const hasWebsite =
        !!website &&
        !website.includes("facebook.com") &&
        !website.includes("yelp.com") &&
        !website.includes("instagram.com");

      businesses.push({
        name: place.name,
        address: place.formatted_address,
        phone: details?.formatted_phone_number,
        rating: place.rating,
        reviewCount: place.user_ratings_total,
        website: website || undefined,
        hasWebsite,
        googleMapsUrl: `https://maps.google.com/?cid=${place.place_id}`,
        category,
        placeId: place.place_id,
      });
    }

    nextPageToken = data.next_page_token;
    page++;
    console.log(
      `  Page ${page}: found ${data.results?.length || 0} results (${businesses.length} total)`
    );
  } while (nextPageToken && page < 3); // Max 3 pages (60 results)

  return businesses;
}

async function getPlaceDetails(
  placeId: string
): Promise<{ website?: string; formatted_phone_number?: string } | null> {
  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=website,formatted_phone_number&key=${API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();
  return data.result || null;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log(`\nFinding ${category}s in ${city} without websites...\n`);

  const allBusinesses = await searchPlaces(category, city);
  const noWebsite = allBusinesses.filter((b) => !b.hasWebsite);
  const withWebsite = allBusinesses.filter((b) => b.hasWebsite);

  console.log(`\n--- Results ---`);
  console.log(`Total found: ${allBusinesses.length}`);
  console.log(`Without website: ${noWebsite.length}`);
  console.log(`With website: ${withWebsite.length}`);

  // Sort by rating (highest first) - these are the best prospects
  noWebsite.sort(
    (a, b) => (b.rating || 0) - (a.rating || 0)
  );

  // Save results
  const resultsDir = join(import.meta.dirname || __dirname, "results");
  mkdirSync(resultsDir, { recursive: true });

  const filename = `${category.replace(/\s+/g, "-")}-${city.replace(/[,\s]+/g, "-").toLowerCase()}.json`;
  const filepath = join(resultsDir, filename);

  writeFileSync(
    filepath,
    JSON.stringify(
      {
        query: { category, city, radius },
        timestamp: new Date().toISOString(),
        summary: {
          total: allBusinesses.length,
          withoutWebsite: noWebsite.length,
          withWebsite: withWebsite.length,
        },
        prospects: noWebsite,
        skipped: withWebsite.map((b) => ({
          name: b.name,
          website: b.website,
        })),
      },
      null,
      2
    )
  );

  console.log(`\nResults saved to: ${filepath}`);

  // Print top prospects
  if (noWebsite.length > 0) {
    console.log(`\n--- Top Prospects (no website, highest rated) ---\n`);
    noWebsite.slice(0, 10).forEach((b, i) => {
      console.log(
        `${i + 1}. ${b.name} (${b.rating || "?"} stars, ${b.reviewCount || 0} reviews)`
      );
      console.log(`   ${b.address}`);
      console.log(`   Phone: ${b.phone || "N/A"}`);
      if (b.website) console.log(`   Has: ${b.website} (social only)`);
      console.log();
    });
  }
}

main().catch(console.error);
