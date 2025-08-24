import Section from '@components/Section'
import { projects } from '@content/projects'

export default function ProjectsSection() {
  return (
    <Section title="Projects" id="projects" subtitle="Selected security-focused work">
      <div className="grid md:grid-cols-2 gap-4">
        {projects.map(p => (
          <div key={p.name} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold">{p.name}</div>
                <p className="text-sm text-muted mt-1">{p.description}</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags.map(t => <span key={t} className="badge">{t}</span>)}
            </div>
            <div className="mt-4 flex gap-3 text-sm">
              {p.links?.map(l => <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
