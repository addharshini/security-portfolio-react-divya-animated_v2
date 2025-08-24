import Section from '@components/Section'
import { skills } from '@content/skills'

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="card p-5">
      <div className="text-sm text-muted">{title}</div>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map(s => <span key={s} className="badge">{s}</span>)}
      </div>
    </div>
  )
}

export default function SkillsSection() {
  return (
    <Section title="Skills" subtitle="Practical expertise across the security stack" id="skills">
      <div className="grid md:grid-cols-2 gap-4">
        <SkillGroup title="Languages" items={skills.languages} />
        <SkillGroup title="Security" items={skills.security} />
        <SkillGroup title="Cloud" items={skills.cloud} />
        <SkillGroup title="Tooling" items={skills.tooling} />
        <SkillGroup title="Standards" items={skills.standards} />
      </div>
    </Section>
  )
}
