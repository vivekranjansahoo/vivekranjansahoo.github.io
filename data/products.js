// ============================================================================
// VivekApp Studio — Single Source of Truth for All Games, Apps & Experiments
// ============================================================================
// TO ADD A NEW GAME OR APP:
// 1. Put its images in /assets/images/ (e.g. mygame-icon.jpg, mygame-hero.jpg).
// 2. Copy the template object below and append it to PRODUCTS_CATALOGUE.
// 3. Optionally copy /wordzumi/index.html to /mygame/index.html and set
//    <body data-product-id="mygame"> for a full dedicated detail page.
//
// All paths are relative to the site ROOT (no leading "./" or "/"), so both
// the homepage (index.html) and nested pages (wordzumi/index.html) work.
//
// TEMPLATE:
// {
//   id: "my-game",
//   name: "My Game",
//   subtitle: "Infinite Puzzle Adventure",
//   tagline: "Short catchy tagline.",
//   packageId: "com.vivekapp.mygame",
//   category: "Games",                  // "Games" | "Applications" | "AI Products" | "Experiments"
//   type: "Puzzle Game",
//   platform: "Android",
//   status: "Available",                // "Available" | "Coming Soon" | "In Development" | "Experimental"
//   featured: false,                    // Set true on the ONE product highlighted in the Featured section
//   releaseDate: "2027-01",             // YYYY-MM (used for "Sort: Latest")
//   shortDescription: "One-line summary for product cards.",
//   fullDescription: "Longer overview shown on the detail page and modal.",
//   icon: "assets/images/mygame-icon.jpg",
//   heroImage: "assets/images/mygame-hero.jpg",
//   heroWidth: 1376,
//   heroHeight: 768,
//   gallery: [
//     { src: "assets/images/mygame-hero.jpg", width: 1376, height: 768, alt: "My Game artwork" }
//   ],
//   highlights: [                       // Displayed on the dedicated detail page (3-column grid)
//     { icon: "sports_esports", title: "Core Feature", description: "Short description." }
//   ],
//   features: ["Feature one", "Feature two"], // Displayed as pill list in the quick modal
//   tags: ["puzzle", "offline", "android"],
//   storeLinks: {
//     googlePlay: null,                 // Paste full Google Play URL when live, e.g. "https://play.google.com/store/apps/details?id=..."
//     label: "Android Release Ready"
//   },
//   pageUrl: "mygame/index.html",       // Set to null if there is no dedicated page yet
//   privacyPolicyUrl: "mygame/privacy-policy.html",
//   termsUrl: "mygame/terms.html",      // Set to null if not created yet
//   supportUrl: "mailto:work.vivekranjansahoo@gmail.com?subject=My%20Game%20Support"
// }
// ============================================================================

window.VIVEKAPP_STUDIO = {
  name: "VivekApp Studio",
  owner: "Vivek Ranjan Sahoo",
  email: "work.vivekranjansahoo@gmail.com",
  year: 2026
};

window.PRODUCTS_CATALOGUE = [
  {
    id: "wordzumi",
    name: "WORDZUMI",
    subtitle: "Infinite Word Search",
    tagline: "Play with Words. Grow Without Limits.",
    packageId: "com.vivekapp.wordzumi",
    category: "Games",
    type: "Word Puzzle",
    platform: "Android",
    status: "Available",
    featured: true,
    releaseDate: "2026-12",
    shortDescription: "Infinite word search across 8 themed worlds with offline daily sprints and coin rewards.",
    fullDescription: "Explore 8 handcrafted themed worlds, sharpen your focus in offline daily sprints, and uncover words in every direction — engineered for fast, distraction-free mobile play.",
    icon: "assets/images/wordzumi-icon.jpg",
    heroImage: "assets/images/wordzumi-hero.jpg",
    heroWidth: 1024,
    heroHeight: 500,
    gallery: [
      { src: "assets/images/wordzumi-hero.jpg", width: 1024, height: 500, alt: "WORDZUMI — Infinite Word Search official banner (Play Offline, 8 Worlds)" },
      { src: "assets/images/studio-hero.jpg", width: 1376, height: 768, alt: "VivekApp Studio mobile experience showcase" }
    ],
    highlights: [
      {
        icon: "public",
        title: "8 Themed Worlds",
        description: "Progress through 8 distinct visual and vocabulary worlds, each introducing fresh word sets and grid layouts."
      },
      {
        icon: "bolt",
        title: "Offline Daily Sprints",
        description: "Jump into focused daily challenges anywhere — no internet connection or account login required."
      },
      {
        icon: "monetization_on",
        title: "Coin Rewards & Directions",
        description: "Earn coins for clever finds and search across horizontal, vertical, and diagonal word-search directions."
      }
    ],
    features: [
      "8 themed worlds",
      "Offline daily sprints",
      "Coin rewards",
      "Multi-direction search",
      "Offline-first gameplay"
    ],
    tags: ["word", "puzzle", "offline", "android", "casual"],
    storeLinks: {
      googlePlay: null,
      label: "Android Release Ready"
    },
    pageUrl: "wordzumi/index.html",
    privacyPolicyUrl: "wordzumi/privacy-policy.html",
    termsUrl: "wordzumi/terms.html",
    supportUrl: "mailto:work.vivekranjansahoo@gmail.com?subject=WORDZUMI%20Support"
  }
];
