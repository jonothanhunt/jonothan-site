// The pills under every Tiles page's header.
export const tilesLinks = (current: "overview" | "privacy") => [
  { label: "Tiles", href: "/apps/tiles", current: current === "overview" },
  { label: "Support", href: "/support" },
  { label: "Privacy", href: "/apps/tiles/privacy", current: current === "privacy" },
];
