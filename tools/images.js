// Keep the original article keys for backwards compatibility with existing posts.
const { esc } = require('./md');
const { photo, choices } = require('./photo');
const SCENES = Object.fromEntries(Object.keys(choices).map(key => {
  const { src, alt } = photo(key);
  return [key, { name: alt, src, alt }];
}));

function scene(key, o = {}) {
  const {src, alt} = photo(key);
  const focus = ['shop', 'studio', 'gathering'].some(name => src.endsWith('/' + name + '.webp'));
  return `<img class="${o.cls || 'illust'}${focus ? ' focus-right' : ''}" src="${src}" alt="${esc(o.alt ?? alt)}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

const sceneOg = () => '/assets/img/og-image.png?v=coral1';
const sceneAlt = () => '열정상회 · 업에 진심인 사람들';

/**
 * 상회보 글 앞머리의 image 값 풀이
 *  - 'hanjan'처럼 그림 이름이면 장면 그림
 *  - '/assets/img/journal/…jpg'처럼 주소면 관리자 화면에서 올린 사진
 */
function postImage(meta) {
  const v = String(meta.image || '').trim();
  if (!v) return null;
  if (SCENES[v]) return { key: v, alt: photo(v).alt, og: sceneOg(v), ogSize: [1200, 630] };
  if (/^\/assets\/img\/[\w./-]+\.(jpe?g|png|webp)$/i.test(v)) return { src: v, alt: meta.imageAlt || '', og: /\.webp$/i.test(v) ? null : v, ogSize: null };
  return null;
}

function postImageTag(img, o = {}) {
  if (!img) return '';
  const alt = o.alt != null ? o.alt : img.alt;
  if (img.key) return scene(img.key, { ...o, alt });
  return `<img class="${o.cls || 'illust'}" src="${esc(img.src)}" alt="${esc(alt)}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

module.exports = { SCENES, scene, sceneOg, sceneAlt, postImage, postImageTag };
