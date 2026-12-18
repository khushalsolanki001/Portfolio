import type { Project } from '@/lib/content'

// Screenshot for a project, or a neutral frame if none is configured.
export function ProjectShot({ project, src }: { project: Project; src?: string }) {
  const imageSrc = src ?? project.image
  if (imageSrc) {
    return <img src={imageSrc} alt={`${project.title} screenshot`} loading="lazy" />
  }
  return (
    <div className="shot-fallback" role="img" aria-label={`${project.title} (screenshot coming soon)`}>
      <span>{project.title}</span>
      <small>Screenshot coming soon</small>
    </div>
  )
}
