// Eagerly imports every downloaded treatment photo so components can look one up by slug.
const modules = import.meta.glob('../assets/skin/*.webp', { eager: true, import: 'default' })

const images = {}
for (const path in modules) {
  const slug = path.split('/').pop().replace('.webp', '')
  images[slug] = modules[path]
}

export default images
