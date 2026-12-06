// Cloudflare Worker "dayplus-publish": every day just after 8:00 a.m. New York time it asks GitHub to run the
// site's Deploy workflow, so the article dated today goes live on time (GitHub's own schedule fires only a few
// times a day). Cron (UTC): 5 12,13 * * *  → 12:05 covers US summer time, 13:05 US winter time.
// Secret GH_TOKEN: a fine-grained GitHub token for folkbanger/dayplus only, permission "Actions: Read and write".
// No fetch handler on purpose: nobody can trigger it from the web.
export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(run(env));
  },
};

async function run(env) {
  const r = await fetch('https://api.github.com/repos/folkbanger/dayplus/actions/workflows/deploy.yml/dispatches', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.GH_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'dayplus-publish-trigger',
    },
    body: JSON.stringify({ ref: 'main' }),
  });
  if (!r.ok) throw new Error(`GitHub answered ${r.status}: ${await r.text()}`);
}
