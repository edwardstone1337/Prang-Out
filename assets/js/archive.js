/* ============================================================
   Prang Out — archive renderer
   Reads assets/data/archive.json and builds the masonry grid.
   The section stays hidden while the manifest is empty, so the
   memorial reads as one quiet screen until there is work to show.

   Manifest shape — an array of:
     {
       "type":    "image" | "video",   // optional, defaults to "image"
       "src":     "/assets/img/archive/tee-01.webp",
       "alt":     "Black tee, screen printed octopus",
       "caption": "Optional caption",  // optional
       "width":   1200,                // optional, prevents layout shift
       "height":  1600                 // optional
     }
   ============================================================ */

const MANIFEST = '/assets/data/archive.json';

/** Allow only same-origin relative paths. Blocks javascript:, data:, remote hosts. */
function safePath(value) {
  if (typeof value !== 'string') return null;
  const path = value.trim();
  if (!path.startsWith('/') || path.startsWith('//')) return null;
  return path;
}

function buildMedia(item) {
  const src = safePath(item.src);
  if (!src) return null;

  const isVideo = item.type === 'video';
  const node = document.createElement(isVideo ? 'video' : 'img');
  node.src = src;

  if (Number.isFinite(item.width))  node.width = item.width;
  if (Number.isFinite(item.height)) node.height = item.height;

  if (isVideo) {
    node.muted = true;
    node.loop = true;
    node.playsInline = true;
    node.autoplay = true;
    node.setAttribute('aria-label', String(item.alt || ''));
  } else {
    node.alt = String(item.alt || '');
    node.loading = 'lazy';
    node.decoding = 'async';
  }

  return node;
}

function buildItem(item) {
  const media = buildMedia(item);
  if (!media) return null;

  const figure = document.createElement('figure');
  figure.className = 'po-archive__item';
  figure.appendChild(media);

  if (item.caption) {
    const caption = document.createElement('figcaption');
    caption.className = 'po-archive__cap';
    caption.textContent = String(item.caption);
    figure.appendChild(caption);
  }

  return figure;
}

async function render() {
  const section = document.getElementById('archive');
  const grid = document.getElementById('archive-grid');
  if (!section || !grid) return;

  let items;
  try {
    const response = await fetch(MANIFEST, { cache: 'no-cache' });
    if (!response.ok) return;
    items = await response.json();
  } catch {
    return; // No manifest, or malformed — leave the memorial as it is.
  }

  if (!Array.isArray(items) || items.length === 0) return;

  const fragment = document.createDocumentFragment();
  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    const node = buildItem(item);
    if (node) fragment.appendChild(node);
  }

  if (!fragment.childElementCount) return;

  grid.appendChild(fragment);
  section.hidden = false;
}

render();
