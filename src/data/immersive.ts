import { projects, type Project, type ProjectTheme } from './content'
import themes from './project-themes.json'

export interface ImmersiveCard {
  slug: string
  name: string
  category: string
  status: string
  image: string
  theme: ProjectTheme
  project?: Project
}

const bySlug = (slug: string): Project => {
  const project = projects.find(item => item.slug === slug)
  if (!project) throw new Error(`Project data missing: ${slug}`)
  return project
}

const nova = bySlug('nova-ai-circuit-designer')
const sos = bySlug('sos-connect')

export const immersiveCards: ImmersiveCard[] = [
  { slug: nova.slug, name: nova.name, category: nova.category, status: nova.status, image: 'projects/nova.webp', theme: themes.nova, project: nova },
  { slug: sos.slug, name: sos.name, category: sos.category, status: sos.status, image: 'projects/sos-connect.webp', theme: themes.sosConnect, project: sos },
  { slug: 'pixelforge-ai', name: 'PixelForge AI', category: 'Informations à confirmer', status: 'À confirmer', image: 'projects/pixelforge.webp', theme: themes.pixelforge },
  { slug: 'univote', name: 'UniVote', category: 'Informations à confirmer', status: 'À confirmer', image: 'projects/univote.webp', theme: themes.univote },
  { slug: 'mecano-ai', name: 'MÉCANO AI', category: 'Informations à confirmer', status: 'À confirmer', image: 'projects/mecano-ai.webp', theme: themes.mecano },
]
