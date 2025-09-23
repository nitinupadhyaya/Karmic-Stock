const withPWA = require("next-pwa")({
  dest: "public",
  // disable: process.env.NODE_ENV === "development", // optional: disable in dev mode
  register: true,
  skipWaiting: true,
});

module.exports = withPWA({
  // your existing Next.js config here, if any
});
