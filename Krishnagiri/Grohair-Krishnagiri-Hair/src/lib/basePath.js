export function withBase(path) {
  const base = import.meta.env.BASE_URL
  const clean = path.replace(/^\//, '')
  return clean ? `${base}${clean}` : base
}
