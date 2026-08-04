export function joinAssetBase(path: string, base: string) {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}${path.replace(/^\/+/, '')}`
}

export function assetUrl(path: string) {
  return joinAssetBase(path, import.meta.env.BASE_URL)
}
