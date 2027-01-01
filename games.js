// ALL THE GAMES. Every game reads this file, so a change here shows up in all of them.
//
// One line is one game:   ['Name', 'address', 'icon'],
//   - To add a game, copy a line, change what is inside the quotes, and keep the comma at the end.
//   - The names appear in this order. Each game leaves itself out.
//   - The address is always beforeidie.live/name/. It shows the GitHub repository with that same name by itself.
//   - To hide a game for a while, put // in front of its line.
//   - The icon is a drawing in a 24 x 24 box, in thin lines. Leave it as '' and a gamepad is used.
//   - The same icon goes on the browser tab, white on dark, unless the game's page already has its own.
const GAMES = [
  ['McGull', 'https://beforeidie.live/', '<path d="M12 2.3L11 2.4L10 2.8L9.2 3.4L8.6 4.2L8.2 5.1L8.1 5.6L8 7.7L7.8 8.7L7.4 9.6L6.2 11.3L5.7 12.2L5.4 13.2L5.2 14.7L5.3 15.7L5.7 16.7L6.3 17.5L7.1 18.2L8 18.6L9.4 19.1L10.5 19.3L12 19.4L13.5 19.3L14.6 19.1L16 18.6L16.9 18.2L17.7 17.5L18.3 16.7L18.7 15.7L18.8 14.7L18.6 13.2L18.3 12.2L17.8 11.3L16.6 9.6L16.2 8.7L16 7.7L15.9 5.6L15.8 5.1L15.4 4.2L14.8 3.4L14 2.8L13 2.4L12 2.3ZM7.9 11.9L7.6 13.4L7.6 14.1L7.7 15L8.1 16.3L8.8 17.6M16.1 11.9L16.4 13.4L16.4 14.1L16.3 15L15.9 16.3L15.2 17.6M10.2 19.4L10.2 21.6L10.2 21.7L8.9 21.7M13.8 19.4L13.8 21.6L13.8 21.7L15.1 21.7M10.2 21.7L11.2 21.7M13.8 21.7L12.8 21.7M12 6.6L12.4 6.6L12.8 6.8L13.2 7L13.4 7.3L13.5 7.7L13.4 8.2L13.3 8.5L12 10.2L10.7 8.5L10.6 8.2L10.5 7.7L10.6 7.3L10.8 7L11.2 6.8L11.6 6.6L12 6.6"/><path class="ey" d="M9.9 6v.01M14.1 6v.01"/>'],
  ['Lukeni', 'https://beforeidie.live/lukeni/', '<path d="M6.5 2C16.5 5 16.5 18.5 8 22.5M6.5 2L8 22.5"/><circle cx="17" cy="16" r="3.8"/>'],
  ['Trash', 'https://beforeidie.live/trash/', '<path d="M4.5 6H19.5M9 6V3.5H15V6M6 6L7.2 21.5H16.8L18 6"/><path class="ey" d="M10 11v.01M14 11v.01"/>'],
  ['xxx', 'https://beforeidie.live/xxx/', '<path d="M4.5 3.5L8.8 6.6Q12 5.7 15.2 6.6L19.5 3.5V12.5C19.5 17.5 16.2 20.5 12 20.5S4.5 17.5 4.5 12.5ZM10.9 14.2H13.1L12 15.5ZM12 15.5C12 17 10.2 17.3 9.5 16.3M12 15.5C12 17 13.8 17.3 14.5 16.3"/><path class="ey" d="M8.8 11.2v.01M15.2 11.2v.01"/>'],
  ['Pipa', 'https://beforeidie.live/pipa/', '<path d="M13.5 2L20 8.5L13 17L6.5 8.5ZM13.5 2L13 17M6.5 8.5H20M13 17C13 19.5 10.5 18 9.5 19.5S7 21.5 4.5 21"/>'],
  ['Ollphéist', 'https://beforeidie.live/ollpheist/', '<path d="M12.6 2.2C13.2 6 18.8 8.8 18.8 14.6C18.8 18.8 15.8 21.8 12 21.8S5.2 18.8 5.2 14.6C5.2 11.6 6.8 9.8 7.8 7.8C8.6 9 9.2 9.8 10 10.4C11.4 8 12.6 5.4 12.6 2.2ZM12.2 12.6C12.6 14.6 14.9 15.6 14.9 18C14.9 20.2 13.6 21.8 12 21.8S9.1 20.2 9.1 18C9.1 15.8 11.4 14.8 12.2 12.6Z"/>'],
  ['JOB', 'https://beforeidie.live/job/', '<path d="M7.8 8.6L7.2 2.2H16.8L16.2 8.6M3.6 8.6H20.4M7.6 6.2H10.6M13.4 6.2H16.4M10.6 5H13.4V7.4H10.6ZM6.4 8.8C5 13.6 6 18 8.4 19.6L10 19L12 22L14 19L15.6 19.6C18 18 19 13.6 17.6 8.8M6.2 12.6C7.6 12.6 8 14.2 9 14.6M17.8 12.6C16.4 12.6 16 14.2 15 14.6M12 15C11 13.9 9.6 14 8.8 15.4C10 16.4 11.4 16.2 12 15C12.6 16.2 14 16.4 15.2 15.4C14.4 14 13 13.9 12 15Z"/><path class="ey" d="M10.1 11.4v.01M13.9 11.4v.01"/>'],
  ['DART Coaster', 'https://beforeidie.live/dart/', '<path d="M5 18V8C5 4.6 7.2 2.8 12 2.8S19 4.6 19 8V18ZM7.4 7.6H11V12.4H7.4ZM13 7.6H16.6V12.4H13ZM7.6 18L5.6 21.6M16.4 18L18.4 21.6M6.8 19.8H17.2"/><path class="ey" d="M8.2 15.3v.01M15.8 15.3v.01"/>'],
  ['Rider', 'https://beforeidie.live/rider/', '<circle cx="5" cy="18" r="3.5"/><circle cx="19" cy="18" r="3.5"/><path d="M5 18L8.8 13H16.4L11.6 18H5M19 18L15.6 9H18.4M8.8 13H2.2V3.6H11V13M2.2 6.6H11"/>'],
  ['Dive', 'https://beforeidie.live/dive/', '<path d="M5.5 7H15.5A3 3 0 0 1 18.5 10V12.5A3.5 3.5 0 0 1 15 16C12.8 16 12.5 13.2 10.5 13.2S8.2 16 6 16A3.5 3.5 0 0 1 2.5 12.5V10A3 3 0 0 1 5.5 7ZM21.5 2.5V16.5C21.5 19.2 19.8 21 17.2 21H12.5"/><path class="ey" d="M7 10.6v.01M14 10.6v.01"/>'],
];
const NAME = 'Rafa Ferla';
const ROLE = 'Art Director';

// ---------------------------------------------------------------- nothing to change below here
(() => {
const MAN = '<path d="M12 2.2L11.2 2.3L10.4 2.7L10.1 3L9.9 3.3L9.7 4.1L9.6 5L9.8 5.8L10.2 6.5L10.8 7L11 7.3L11 7.8L10.7 7.9L9.5 8.1L8.7 8.5L8.4 8.8L8.2 9.1L8.1 9.5L8.1 10L8.5 14.5L8.7 14.8L15.3 14.8L15.5 14.5L15.9 10L15.9 9.5L15.8 9.1L15.6 8.8L15.3 8.5L14.9 8.3L14.1 8L13.3 7.9L13 7.8L13 7.3L13.2 7L13.8 6.5L14.2 5.8L14.3 5.4L14.4 4.5L14.2 3.7L13.9 3L13.6 2.7L12.8 2.3L12 2.2ZM8.1 9.8L7.5 10.9L7.1 12.1L6.9 13.7L6.9 15.2M15.9 9.8L16.5 10.9L16.9 12.1L17.1 13.7L17.1 15.2M10.2 14.8L10.2 21.5L10.1 21.6L8.6 21.6M13.8 14.8L13.8 21.5L13.9 21.6L15.4 21.6M10.2 21.6L9.9 21.6M13.8 21.6L14.1 21.6M12 5.9L12.5 5.8L12.9 5.5L12.5 5.8L12 5.9L11.5 5.8L11.1 5.5L11.5 5.8L12 5.9M10 3.5L10.4 2.7L10.8 2.3L11 2.2L11.6 2.1L12.1 2.3L12.9 2L13.2 2.1L13.4 2.2L13.6 2.4L13.9 3L14 3.5"/><path class="ey" d="M11.15 4.3v.01M12.85 4.3v.01"/>';
const PAD = '<path d="M7.5 7H16.5C20 7 21.5 11 21.8 15C22 18.3 18.8 18.8 17 16L16 14.5H8L7 16C5.2 18.8 2 18.3 2.2 15C2.5 11 4 7 7.5 7ZM8 9.3V12.3M6.5 10.8H9.5"/><path class="ey" d="M15 11.8v.01M17 9.8v.01"/>';
const CSS = `#by{position:fixed;z-index:9;left:22px;bottom:18px;display:flex;align-items:center;gap:20px;font-size:15px;line-height:1;color:var(--ink,#fff)}
#by button{all:unset;position:relative;box-sizing:border-box;flex:none;display:flex;align-items:center;justify-content:space-between;width:80px;height:38px;padding:0 6px;border:1px solid;border-radius:19px;cursor:pointer;touch-action:manipulation}
#by button::before{content:'';position:absolute;left:3px;top:3px;width:36px;height:30px;border-radius:15px;background:currentColor;z-index:0;clip-path:none;transition:transform .45s cubic-bezier(.5,0,.2,1)}
#by.on button::before{transform:translateX(36px)}
#by svg{position:relative;width:26px;height:26px;margin:0 2px;fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;overflow:visible;transition:color .3s .1s}
#by .ey{stroke-width:1.9}
#by:not(.on) button svg:first-child,#by.on button svg:last-child{color:var(--inv,#13242a)}
#by div{display:flex;flex-wrap:wrap;align-items:center;gap:0 20px;max-width:calc(100vw - 150px);visibility:hidden;opacity:0;transform:translateX(-10px);transition:opacity .35s,transform .45s cubic-bezier(.2,.7,.2,1),visibility 0s .45s}
#by.on div{visibility:visible;opacity:1;transform:none;transition-delay:0s}
#by b{display:grid;gap:5px;font-weight:600;white-space:nowrap}
#by i{all:unset;font-weight:400;opacity:.85}
#by b>i{font-size:.82em}
#by div svg{flex:none;margin:0 -8px 0 0;padding-left:20px;border-left:1px solid;box-sizing:content-box}
#by a{color:inherit;text-decoration:none;padding:12px 0;opacity:.9}
#by a:hover{opacity:1;text-decoration:underline;text-underline-offset:4px}
#by :focus-visible{outline:2px solid;outline-offset:3px}
@media(max-width:760px){#by{left:14px;bottom:calc(10px + env(safe-area-inset-bottom))}#by div{position:absolute;flex-wrap:nowrap;left:4px;bottom:calc(100% + 12px);flex-direction:column;align-items:flex-start;gap:0;transform:translateY(8px)}#by b{padding-bottom:12px}#by div svg{margin:0 0 4px -2px;padding:0;border:0}}
@media(min-width:761px) and (max-width:1400px){#by.McGull div#others{position:absolute;left:4px;bottom:calc(100% + 12px);flex-flow:column nowrap;align-items:flex-start;gap:0}#by.McGull #others b{padding-bottom:12px}#by.McGull #others svg{margin:0 0 4px -2px;padding:0;border:0}}
@media(prefers-reduced-motion:reduce){#by *,#by button::before{transition:none!important}}`;
// a page at its GitHub address is the same room as the one at home
const SITE = 'beforeidie.live/', ROOMS = { voltadomundo: 'lukeni', 'ollph-ist': 'ollpheist', duby: '' };
const place = u => { const p = u.toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/[?#].*$/, '').replace(/index\.html$/, ''), m = p.match(/^haphfles\.github\.io\/([^/]+)\/?(.*)$/); return m ? SITE + ((m[1] in ROOMS ? ROOMS[m[1]] : m[1]) + '/' + m[2]).replace(/^\//, '') : p; };
const tag = document.currentScript?.dataset.game, here = place(location.href);
const me = GAMES.filter(g => place(g[1]) === SITE ? here === SITE : here.startsWith(place(g[1])))[0] || GAMES.find(g => g[0] === (tag === 'Dublin' ? 'McGull' : tag)) || ['', '', PAD];
// somebody at the GitHub address is taken home, if home answers, with whatever this game had saved
if (location.hostname === 'haphfles.github.io' && self === top && here.startsWith(SITE) && here !== SITE) {
  const i = new Image; i.onload = () => {
    const d = {}; try { for (let k = 0; k < localStorage.length; k++) { const n = localStorage.key(k), v = localStorage.getItem(n); if (!/^dublin-/.test(n) && v.length < 4e5) d[n] = v; } } catch { }
    const all = encodeURIComponent(JSON.stringify([d, location.hash])); location.replace('https://' + here + location.search + (Object.keys(d).length && all.length < 1.5e6 ? '#moved=' + all : location.hash));
  }; i.src = 'https://' + SITE + 'house.svg?' + Date.now();
}
const start = () => {
  document.getElementById('by')?.remove(); // an older switch
  const by = document.createElement('nav'), css = document.createElement('style'), svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d || PAD}</svg>`; css.textContent = CSS; by.id = 'by'; by.className = me[0].replace(/\W/g, '');
  by.innerHTML = `<button type="button" role="switch" aria-checked="false" aria-label="The man behind ${me[0] || 'the game'}">${svg(me[2])}${svg(MAN)}</button><div id="others"><b><span><i>by</i> ${NAME}</span><i>${ROLE}</i></b>${svg(PAD)}${GAMES.filter(g => g !== me).map(g => `<a href="${g[1]}">${g[0]}</a>`).join('')}</div>`;
  const b = by.firstChild; b.onclick = () => { b.setAttribute('aria-checked', by.classList.toggle('on')); b.blur(); };
  for (const n of ['pointerdown', 'mousedown', 'touchstart']) by.addEventListener(n, e => e.stopPropagation(), { passive: true });
  document.head.append(css); document.body.append(by);
};
// the icon on the browser tab: this game's drawing. A page that has its own keeps it ("data:," means none)
const tab = () => {
  const own = [...document.querySelectorAll('link[rel~=icon]')]; if (own.some(l => l.getAttribute('href') && l.getAttribute('href') !== 'data:,')) return; own.forEach(l => l.remove());
  const art = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24"><style>.ey{stroke-width:2.6}</style><rect width="24" height="24" rx="5.5" fill="#13242a"/><g transform="translate(12 12) scale(.8) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${me[2] || PAD}</g></svg>`, url = 'data:image/svg+xml,' + encodeURIComponent(art);
  const put = (type, href) => { document.querySelectorAll('link[data-tab]').forEach(l => l.remove()); const l = document.createElement('link'); l.rel = 'icon'; l.type = type; l.href = href; l.dataset.tab = ''; document.head.append(l); };
  put('image/svg+xml', url); const i = new Image(); i.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 64; c.getContext('2d').drawImage(i, 0, 0, 64, 64); put('image/png', c.toDataURL()); } catch { } }; i.src = url; // as a plain picture too, for browsers that do not take drawings
};
tab();
document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
})();
