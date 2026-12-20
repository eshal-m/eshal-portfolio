// Any image you drop into these folders is picked up automatically, in name order
// (photo-1.jpg, photo-2.jpg, ... / painting-1.jpg, painting-2.jpg, ...).
const byName = (files) =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, url]) => url)

export const photos = byName(
  import.meta.glob('./assets/photos/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' }),
)
export const paintings = byName(
  import.meta.glob('./assets/paintings/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' }),
)
