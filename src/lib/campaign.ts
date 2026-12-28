// App Store campaign links: one `ct` per page, so App Store Connect › Campaigns shows which page
// brought each download. Rules (riset + Thony, 28 Dec 2026): lowercase, no spaces, max 40 chars.
// The full table lives in CAMPAIGN-LINKS.md (run `node scripts/campaign-table.mjs` after adding pages).

export const appStoreLink = (ct: string) => `https://apps.apple.com/app/id6836156304?pt=129658667&ct=${ct}&mt=8`;

/** Short names for the comparison pages; every other article is b-<slug>. */
export const SHORT_CT: Record<string, string> = {
  'best-habit-tracker-app-iphone': 'b-best-iphone',
  'habit-tracker-apps-price-compared': 'b-price-compared',
  'streaks-alternatives': 'b-streaks-alt',
  'free-habit-tracker-iphone-no-account': 'b-free-no-account',
};

export const ctForPost = (slug: string) => SHORT_CT[slug] ?? `b-${slug}`.slice(0, 40);

/** Bio pages reuse the home page; each gets its own ct for every button on it. */
export const BIO_CT: Record<string, string> = { tt: 'tiktok-bio', ig: 'ig-bio', fb: 'fb-bio', yt: 'yt-bio' };

/** The ct for a page, from its path. `place` names the button on the home page (hero, nav, world, footer). */
export const ctForPath = (path: string, place?: string): string => {
  const parts = path.split('/').filter(Boolean);
  if (parts.length === 0) return place ? `home-${place}` : 'home';
  if (parts.length === 1 && BIO_CT[parts[0]]) return BIO_CT[parts[0]];
  if (parts[0] === 'blog') {
    if (parts.length === 2 && parts[1] !== 'page' && parts[1] !== 'topic') return ctForPost(parts[1]);
    return 'blog-index';
  }
  return 'website';
};
