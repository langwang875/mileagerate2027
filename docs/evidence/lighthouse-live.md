# Live Lighthouse results

Measured against `https://mileagerate2027.pages.dev` on 2026-12-10 (Asia/Shanghai),
Lighthouse 12.8.2, Chrome for Testing 159 headless shell, default mobile emulation
(4x CPU throttle, slow 4G), no local caching.

| Page | Path | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| calculator | `/mileage-deduction-calculator/` | 97 | 100 | 100 | 100 | 1.55 s | 186 ms | 0.000 |
| history | `/mileage-rate-history/` | 96 | 100 | 100 | 100 | 1.73 s | 199 ms | 0.000 |
| home | `/` | 93 | 100 | 100 | 100 | 1.46 s | 278 ms | 0.000 |
| log | `/mileage-log/` | 91 | 100 | 100 | 100 | 2.27 s | 215 ms | 0.000 |
| rate2027 | `/irs-mileage-rate-2027/` | 93 | 100 | 100 | 100 | 1.90 s | 210 ms | 0.000 |
| uber | `/uber-driver-mileage-deduction-2027/` | 90 | 100 | 100 | 100 | 1.82 s | 328 ms | 0.000 |

Reproduce:

```bash
CHROME_PATH=/path/to/chrome node node_modules/lighthouse/cli/index.js \
  https://mileagerate2027.pages.dev/ \
  --only-categories=performance,accessibility,best-practices,seo
```

Functional verification (17 assertions, real Chromium): `node scripts/verify.mjs https://mileagerate2027.pages.dev`.
