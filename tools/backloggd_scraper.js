{
  // Backloggd library exporter — run in the browser console on your games page.
  // Auto-scrolls to load every card, then downloads a JSON named after the URL.

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  (async () => {
    // 1. Scroll to the bottom until no new cards appear (the grid is lazy-loaded)
    let lastCount = -1;
    let stable = 0;
    for (let i = 0; i < 200; i++) {
      window.scrollTo(0, document.body.scrollHeight);
      await sleep(1200);
      const count = document.querySelectorAll('.card.game-cover[game_id]').length;
      if (count === lastCount) {
        // give the loader a second chance before giving up
        await sleep(1500);
        const recount = document.querySelectorAll('.card.game-cover[game_id]').length;
        if (recount === lastCount && ++stable >= 2) break;
        if (recount !== lastCount) stable = 0;
      } else {
        stable = 0;
      }
      lastCount = count;
    }
    window.scrollTo(0, 0);
    await sleep(300);

    // 2. Scrape visible cards
    const cards = document.querySelectorAll('.card.game-cover[game_id]');
    const games = Array.from(cards).map((card) => {
      const id = card.getAttribute('game_id');
      const linkEl = card.querySelector('a.cover-link');
      const imgEl = card.querySelector('img.card-img');
      const titleEl = card.querySelector('.game-text-centered');
      const logEl = document.querySelector(`#preloaded-log-${id} > div`);
      const href = linkEl?.getAttribute('href') || null;

      return {
        id: id ? Number(id) : null,
        title: titleEl?.textContent?.trim() || imgEl?.getAttribute('alt')?.trim() || null,
        url: href ? new URL(href, window.location.origin).href : null,
        cover: imgEl?.getAttribute('src') || null,
        status: logEl?.getAttribute('data-status-title') || null,
        rating: logEl?.getAttribute('data-rating') ? Number(logEl.getAttribute('data-rating')) : null,
        logId: logEl?.getAttribute('data-log-id') || null,
        playedAt: logEl?.getAttribute('data-is-play') || null,
        isPlaying: Boolean(logEl?.getAttribute('data-is-playing')),
        isBacklog: Boolean(logEl?.getAttribute('data-is-backlog')),
        isWishlist: Boolean(logEl?.getAttribute('data-is-wishlist')),
        isLiked: Boolean(logEl?.getAttribute('data-is-liked')),
      };
    });

    const uniqueGames = Array.from(new Map(games.map((g) => [g.id, g])).values());

    // 3. Name the file after the URL: /u/<user>/games/<list>/ -> backloggd-<user>-<list>.json
    const seg = location.pathname.split('/').filter(Boolean);
    const ui = seg.indexOf('u');
    const user = ui >= 0 && seg[ui + 1] ? seg[ui + 1] : 'user';
    const rest = ui >= 0 ? seg.slice(ui + 2) : [];
    const gi = rest.indexOf('games');
    let list = 'library';
    if (gi >= 0 && rest[gi + 1]) list = rest[gi + 1];
    else if (rest.length) list = rest[0];
    const filename = `backloggd-${user}-${list}.json`;

    // 4. Download
    const blob = new Blob([JSON.stringify(uniqueGames, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    console.log('Сохранено игр:', uniqueGames.length, '->', filename);
  })();
}
