// The pills under every Orb Runner page's header.
export const orbRunnerLinks = (current: "overview" | "privacy") => [
  { label: "Orb Runner", href: "/apps/orb-runner", current: current === "overview" },
  { label: "Support", href: "/support" },
  { label: "Privacy", href: "/apps/orb-runner/privacy", current: current === "privacy" },
];
