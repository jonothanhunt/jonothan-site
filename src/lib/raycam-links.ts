// The pills under every RayCam page's header.
export const raycamLinks = (current: "overview" | "privacy") => [
  { label: "RayCam", href: "/apps/raycam", current: current === "overview" },
  { label: "Support", href: "/support" },
  { label: "Privacy", href: "/apps/raycam/privacy", current: current === "privacy" },
];
