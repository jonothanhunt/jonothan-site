// Each app's App Store id. The address has no country in it: on an iPhone it
// opens in the reader's own store, whichever that is.
export const APP_STORE_IDS = {
  orbRunner: "6852263626",
  raycam: "6849656969",
  tiles: "6842671300",
} as const;

export const appStoreUrl = (id: string) => `https://apps.apple.com/app/id${id}`;
