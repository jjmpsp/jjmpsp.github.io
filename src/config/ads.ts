// Google AdSense settings.
//
// Ads are only "live" when the site is built with PUBLIC_ADS_MODE=live, which the
// deploy workflow sets. Everywhere else (npm run dev, a local npm run build /
// preview) the AdSense script is not loaded and every ad slot shows a test banner
// instead, so you can see where ads will appear without serving real ads.

export const ADS_LIVE = import.meta.env.PUBLIC_ADS_MODE === 'live';

export const ADSENSE_CLIENT = 'ca-pub-9259836823539954';

// Ad unit IDs from AdSense (Ads → By ad unit → Display ads / In-article ads).
// `default` fills any placement left empty, so one responsive display unit is enough
// to switch every placement on. With no ID at all, a placement renders nothing live
// and only Google's auto ads show.
export const AD_SLOTS = {
	default: '',
	sidebar: '', // sidebar, below the profile and current-role boxes
	sidebarSticky: '', // bottom of the sidebar, sticky on desktop only
	midArticle: '', // middle of longer posts (in-article format)
	inArticle: '', // end of every post (in-article format)
	listing: '', // inside the blog and tag post lists
	travel: '', // travel pages with enough writing
};

export type AdSlotName = Exclude<keyof typeof AD_SLOTS, 'default'>;

export const adSlotId = (slot: AdSlotName) => AD_SLOTS[slot] || AD_SLOTS.default;

// Pages without ads pass ads={false} to BaseLayout. Two kinds:
// - Pages AdSense does not allow ads on: no real content (404, search results) or
//   used for navigation and contact.
// - Professional pages, kept ad-free so they read as a CV: home, About, Career,
//   Work (projects) and Portfolio, including each project and portfolio entry.
