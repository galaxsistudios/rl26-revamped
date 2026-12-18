// RL26 Revamp site: latest release info from GitHub, Discord link, gallery lightbox.
const DISCORD_URL = 'https://discord.gg/CWkupaeVBz';   // permanent invite -> #welcome

const REPO = 'galaxsistudios/rl26-revamp-releases';

// Latest release: version + date (falls back to the static text if GitHub can't be reached).
fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
  .then(r => r.ok ? r.json() : Promise.reject(r.status))
  .then(rel => {
    const date = new Date(rel.published_at).toLocaleDateString(undefined, {day: 'numeric', month: 'long', year: 'numeric'});
    document.querySelectorAll('[data-version]').forEach(el => el.textContent = `Version ${rel.tag_name.replace(/^v/, '')}`);
    document.querySelectorAll('[data-date]').forEach(el => el.textContent = `released ${date}`);
    document.querySelectorAll('[data-notes]').forEach(el => el.href = rel.html_url);
  })
  .catch(() => {});

// Top banner (sale / launch news): shown by default, hidden from data-until (local time) so it ends with no redeploy needed.
document.querySelectorAll('.launch-banner').forEach(el => {
  if (new Date() >= new Date(el.dataset.until + 'T00:00:00')) el.hidden = true;
});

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
