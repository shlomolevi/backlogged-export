{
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
  const blob = new Blob([JSON.stringify(uniqueGames, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'backlogged-games.json';
  a.click();
  URL.revokeObjectURL(url);
  console.log('Сохранено игр:', uniqueGames.length);
}