import Section from '@components/Section'
import { bio } from '@content/bio'
import { site } from '@content/site'

export default function BioSection() {
  return (
    <Section title="Bio" subtitle={bio.headline} id="bio">
      <div className="card p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-4">
            <img src="/profile.jpg" alt={site.name} className="w-28 h-28 rounded-full border object-cover" />
            <div>
              <h3 className="text-xl font-semibold">{site.name}</h3>
              <p className="text-muted mt-1">{site.role} • {site.location}</p>
              <p className="mt-4 leading-relaxed">{bio.about}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {bio.interests.map(i => <span key={i} className="badge">{i}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
