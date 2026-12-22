const files = import.meta.glob('../design/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})

function titleFromPath(path) {
  const file = path.split('/').pop() || path
  return file.replace(/\.[^.]+$/, '').replace(/\s+/g, ' ').trim()
}

export const DESIGNS = Object.entries(files)
  .map(([path, image]) => ({
    title: titleFromPath(path),
    image,
  }))
  .sort((a, b) => a.title.localeCompare(b.title))
