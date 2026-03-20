import profile from "../../data/profile";
import experience from "../../data/experience";
import ScrollReveal from "../effects/ScrollReveal";
import GlassCard from "../ui/GlassCard";
import SectionTitle from "../ui/SectionTitle";

const Experience = () => (
  <section className="section" id="experience" aria-label={profile.nav[4].label}>
    <div className="container">
      <SectionTitle title={profile.experience.title} subtitle={profile.experience.subtitle} />
      <div className="timeline">
        {experience.map((item, index) => (
          <ScrollReveal key={item.id} className="timeline-item" delay={index * 0.08}>
            <span className="timeline-node" style={{ top: `${index * 180 + 56}px` }} aria-hidden="true" />
            <GlassCard className="timeline-card" style={{ padding: "1.2rem" }}>
              <h3 className="timeline-role">{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
              <p className="timeline-period">{item.period}</p>
              <ul className="timeline-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
