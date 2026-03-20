import { FaEnvelope, FaLinkedin, FaPhoneAlt } from "react-icons/fa";
import profile from "../../data/profile";
import useScrollReveal from "../../hooks/useScrollReveal";
import ScrollReveal from "../effects/ScrollReveal";
import GlassCard from "../ui/GlassCard";

const icons = {
  email: FaEnvelope,
  linkedin: FaLinkedin,
  phone: FaPhoneAlt
};

const Contact = () => {
  const { ref, inView } = useScrollReveal({ threshold: 0.35 });

  return (
    <section className="section" id="contact" aria-label={profile.nav[7].label} ref={ref}>
      <div className="container">
        <ScrollReveal>
          <GlassCard className={`contact-panel ${inView ? "active" : ""}`.trim()} style={{ padding: "2rem 1.2rem" }}>
            <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              {profile.contact.title}
            </h2>
            <p className="section-intro" style={{ marginBottom: "1rem", textAlign: "center" }}>
              {profile.contact.subtitle}
            </p>
            <div className="contact-list">
              {profile.contact.entries.map((item) => {
                const Icon = icons[item.type];
                return (
                  <a
                    key={item.type}
                    href={item.href}
                    className="contact-item glass focus-outline"
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={item.label}
                  >
                    <span className="contact-label">
                      <Icon aria-hidden="true" />
                      {item.label}
                    </span>
                    <span>{item.value}</span>
                  </a>
                );
              })}
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
