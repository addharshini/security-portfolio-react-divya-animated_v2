import { motion } from "framer-motion";

type ProjectLink = {
  href: string;
  label: string;
};

type Project = {
  title: string;
  description: string;
  links: ProjectLink[];
};

const projects: Project[] = [
  {
    title: "Cloud Security Analyzer",
    description: "Automated tool that scans AWS infrastructure for misconfigurations and security risks.",
    links: [
      { href: "https://github.com/your-repo/cloud-security-analyzer", label: "GitHub" },
      { href: "https://your-demo-link.com", label: "Demo" },
    ],
  },
  {
    title: "IAM Policy Visualizer",
    description: "Visualization dashboard for understanding complex IAM role and policy relationships.",
    links: [
      { href: "https://github.com/your-repo/iam-visualizer", label: "GitHub" },
    ],
  },
];

export default function ProjectsSection() {
  return (
    <section className="py-16 px-6 bg-background" id="projects">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className="rounded-2xl shadow-soft p-6 bg-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-muted mb-4">{project.description}</p>
              <div className="flex gap-4">
                {project.links.map((link, linkIdx) => (
                  <a
                    key={linkIdx}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}