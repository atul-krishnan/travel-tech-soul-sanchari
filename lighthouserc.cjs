// Lighthouse CI: mobile audits of one page per template on the built site.
// Fails the check if Performance, Accessibility or SEO drops below 90.
const base = "http://localhost:4400";
const pages = [
  "/",
  "/stories",
  "/blog/how-to-watch-a-theyyam-with-respect",
  "/blog/kerala-visitors-few-go-north",
  "/destinations",
  "/destinations/kerala",
  "/resources",
  "/about",
  "/collaborate",
];

module.exports = {
  ci: {
    collect: {
      startServerCommand: "node scripts/serve-static.mjs 4400",
      startServerReadyPattern: "Serving",
      url: pages.map((p) => base + p),
      numberOfRuns: 3,
      settings: { chromeFlags: "--no-sandbox --headless=new" },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9, aggregationMethod: "median-run" }],
        "categories:accessibility": ["error", { minScore: 0.9, aggregationMethod: "median-run" }],
        "categories:seo": ["error", { minScore: 0.9, aggregationMethod: "median-run" }],
        "categories:best-practices": ["warn", { minScore: 0.9, aggregationMethod: "median-run" }],
      },
    },
    // Reports stay in the CI run (uploaded as an artifact), never on a public server.
    upload: { target: "filesystem", outputDir: "./lhci-report" },
  },
};
