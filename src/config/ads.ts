// Google AdSense settings.
//
// Ads are only "live" when the site is built with PUBLIC_ADS_MODE=live, which the
// deploy workflow sets. Everywhere else (npm run dev, a local npm run build /
// preview) the AdSense script is not loaded and every ad slot shows a test banner
// instead, so you can see where ads will appear without serving real ads.

export const ADS_LIVE = import.meta.env.PUBLIC_ADS_MODE === 'live';

export const ADSENSE_CLIENT = 'ca-pub-9259836823539954';

// Ad unit IDs from AdSense (Ads → By ad unit). Leave a slot empty to rely on
// auto ads there: in live mode an empty slot renders nothing.
export const AD_SLOTS = {
	sidebar: '',
	inArticle: '',
	blogListing: '',
} as const;

export type AdSlotName = keyof typeof AD_SLOTS;
