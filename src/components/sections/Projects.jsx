import { FaGithub } from "react-icons/fa";
import profile from "../../data/profile";
import projects from "../../data/projects";
import ScrollReveal from "../effects/ScrollReveal";
import Button from "../ui/Button";
import GlassCard from "../ui/GlassCard";
import SectionTitle from "../ui/SectionTitle";
import Tag from "../ui/Tag";

const Projects = () => (
  <section className="section" id="projects" aria-label={profile.nav[3].label}>
    <div className="container">
      <SectionTitle title={profile.projects.title} subtitle={profile.projects.subtitle} />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ScrollReveal key={project.id} delay={index * 0.08}>
            <GlassCard className="project-card" style={{ padding: "1.3rem" }}>
              <span className="project-watermark" aria-hidden="true">
                {project.watermark}
              </span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-tagline">{project.tagline}</p>
              <div className="tag-row" style={{ marginTop: 0, marginBottom: "1rem" }}>
                {project.tech.map((stack) => (
                  <Tag key={stack} label={stack} />
                ))}
              </div>
              <ul className="project-points">
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div style={{ marginTop: "1rem" }}>
                <Button label={project.githubLabel} href={project.githubUrl} icon={FaGithub} />
              </div>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
