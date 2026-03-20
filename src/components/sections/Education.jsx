import profile from "../../data/profile";
import ScrollReveal from "../effects/ScrollReveal";
import GlassCard from "../ui/GlassCard";
import SectionTitle from "../ui/SectionTitle";

const Education = () => (
  <section className="section" id="education" aria-label={profile.nav[6].label}>
    <div className="container">
      <SectionTitle title={profile.education.title} subtitle={profile.education.subtitle} />
      <div className="education-grid">
        {profile.education.records.map((record, index) => (
          <ScrollReveal key={record.institution} delay={index * 0.08}>
            <GlassCard style={{ padding: "1.2rem" }}>
              <h3 className="edu-title">{record.institution}</h3>
              <p className="edu-meta">{record.program}</p>
              <p className="edu-meta">{record.scoreLabel}</p>
              <p className="edu-meta">{record.period}</p>
              <div className="edu-progress" aria-label={record.scoreLabel}>
                <span style={{ width: `${record.score}%`, transition: "width 1s ease" }} />
              </div>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
