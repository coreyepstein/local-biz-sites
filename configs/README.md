# Target Business Configs

Actual business configs for Denver/Boulder spec sites. These are ready-to-deploy configurations for real local businesses identified as prospects.

Each file is a complete `BusinessConfig` that can be copied directly to `src/config/site.ts` to generate a working site.

## Businesses

1. `evergreen-auto-repair.ts` - Auto repair shop in Lakewood (modern)
2. `casa-del-sol-catering.ts` - Mexican catering in Aurora (warm)
3. `peak-plumbing.ts` - Plumber in Arvada (modern)
4. `wild-bloom-florals.ts` - Florist in Boulder (clean)
5. `sterling-tax-advisors.ts` - Tax prep in Denver (modern)

## Usage

```bash
# Copy config to site.ts
cp configs/evergreen-auto-repair.ts src/config/site.ts

# Validate
npm run validate

# Build
npm run build

# Deploy
npx vercel deploy
```
