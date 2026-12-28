export function remaining(start: string, now: number) {
  const seconds = Math.ceil((Date.parse(start) - now) / 1000)
  if (seconds <= 0) return null
  return [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ]
}

export function mapLinks({ mapQuery, directions }: { mapQuery: string; directions?: string }) {
  const place = encodeURIComponent(mapQuery)
  return {
    preview: `https://maps.google.com/maps?q=${place}&z=16&output=embed`,
    route: directions ?? `https://www.google.com/maps/dir/?api=1&destination=${place}`,
  }
}

export function shareLink(href: string) {
  const url = new URL(href)
  url.hash = ''
  url.search = ''
  return `https://wa.me/?text=${encodeURIComponent(url.href)}`
}
