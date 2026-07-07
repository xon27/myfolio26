const toneCache = new Map()

export function getPreviewTone(src, hoverTone) {
  if (hoverTone === 'dark' || hoverTone === 'light') {
    return Promise.resolve(hoverTone)
  }

  if (!src) return Promise.resolve('light')

  const cacheKey = `${src}`
  if (toneCache.has(cacheKey)) return Promise.resolve(toneCache.get(cacheKey))

  return new Promise((resolve) => {
    const img = new Image()
    img.decoding = 'async'

    img.onload = () => {
      const canvas = document.createElement('canvas')
      const size = 64
      canvas.width = size
      canvas.height = size

      const ctx = canvas.getContext('2d')
      if (!ctx) {
        toneCache.set(cacheKey, 'light')
        resolve('light')
        return
      }

      const sw = img.naturalWidth
      const sh = img.naturalHeight
      const cropW = sw * 0.72
      const cropH = sh * 0.72
      const sx = (sw - cropW) / 2
      const sy = (sh - cropH) / 2

      ctx.drawImage(img, sx, sy, cropW, cropH, 0, 0, size, size)
      const { data } = ctx.getImageData(0, 0, size, size)

      let sum = 0
      for (let i = 0; i < data.length; i += 4) {
        sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
      }

      const tone = sum / (data.length / 4) < 140 ? 'dark' : 'light'
      toneCache.set(cacheKey, tone)
      resolve(tone)
    }

    img.onerror = () => {
      toneCache.set(cacheKey, 'light')
      resolve('light')
    }

    img.src = src
  })
}

export function preloadPreviewTones(projects) {
  projects.forEach((project) => {
    if (project.hoverTone && project.thumb) {
      toneCache.set(`${project.thumb}`, project.hoverTone)
      return
    }
    if (project.thumb) getPreviewTone(project.thumb)
  })
}
