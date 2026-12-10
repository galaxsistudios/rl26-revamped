// RL26 Revamp site: latest release info from GitHub, Discord link, gallery lightbox.
const DISCORD_URL = 'https://discord.gg/CWkupaeVBz';   // permanent invite -> #welcome


if (DISCORD_URL) {
  document.querySelectorAll('.discord-link').forEach(a => { a.href = DISCORD_URL; a.hidden = false; });
  document.querySelectorAll('.discord-cta').forEach(el => el.hidden = false);
}

// Gallery lightbox
const box = document.querySelector('.lightbox');
const boxImg = box.querySelector('img');
document.querySelectorAll('.gallery a').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  boxImg.src = a.href;
  boxImg.alt = a.querySelector('img').alt;
  box.hidden = false;
}));
box.addEventListener('click', () => { box.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') box.hidden = true; });

// Trailer: loads YouTube only when clicked (no autoplay on page load).
document.querySelectorAll('.video[data-yt]').forEach(v => {
  v.querySelector('.video-play').addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0`;
    f.title = v.dataset.title;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    v.replaceChildren(f);
  });
});
