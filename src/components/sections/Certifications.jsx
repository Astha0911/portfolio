import { FaAward } from "react-icons/fa";
import certifications from "../../data/certifications";
import profile from "../../data/profile";
import ScrollReveal from "../effects/ScrollReveal";
import GlassCard from "../ui/GlassCard";
import SectionTitle from "../ui/SectionTitle";

const Certifications = () => (
  <section className="section" id="certifications" aria-label={profile.nav[5].label}>
    <div className="container">
      <SectionTitle title={profile.certifications.title} subtitle={profile.certifications.subtitle} />
      <div className="cert-scroll">
        {certifications.map((cert, index) => (
          <ScrollReveal key={cert.id} delay={index * 0.06}>
            <GlassCard className="cert-card" style={{ padding: "1.1rem" }}>
              <span className="cert-icon" aria-label={cert.badgeLabel}>
                <FaAward />
              </span>
              <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "1.5rem" }}>{cert.name}</h3>
              <p style={{ margin: "0.5rem 0", color: "var(--color-text-secondary)" }}>{cert.issuer}</p>
              <TagText value={cert.year} />
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

const TagText = ({ value }) => <span className="glass-tag">{value}</span>;

export default Certifications;
