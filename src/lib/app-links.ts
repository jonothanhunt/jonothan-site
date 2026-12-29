const NAMES = { "orb-runner": "Orb Runner", raycam: "RayCam", tiles: "Tiles" };
export type App = keyof typeof NAMES;
export const APPS = Object.keys(NAMES) as App[];

/** The way back to an app's page from the pages around it. */
export const backTo = (app: App) => ({
  label: `← ${NAMES[app]}`,
  href: `/apps/${app}`,
});

// The support page is shared, so it's told which app to lead back to.
const support = (app: App) => ({ label: "Support", href: `/support#${app}` });

/** The pills under an app page's header: everywhere but the page you're on. */
export const appLinks = (app: App, page: "overview" | "privacy") =>
  page === "overview"
    ? [support(app), { label: "Privacy", href: `/apps/${app}/privacy` }]
    : [backTo(app), support(app)];
