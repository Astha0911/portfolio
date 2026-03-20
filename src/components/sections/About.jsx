import { useEffect, useState } from "react";
import profile from "../../data/profile";
import ScrollReveal from "../effects/ScrollReveal";
import GlassCard from "../ui/GlassCard";
import SectionTitle from "../ui/SectionTitle";
import Tag from "../ui/Tag";
import useScrollReveal from "../../hooks/useScrollReveal";

const CountValue = ({ value, suffix, run }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!run) return undefined;
    let raf;
    const start = performance.now();
    const duration = 900;

    const animate = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      setCount(value * progress);
      if (progress < 1) raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [run, value]);

  const formatted = Number.isInteger(value) ? Math.round(count).toString() : count.toFixed(2);
  return <span>{`${formatted}${suffix}`}</span>;
};

const About = () => {
  const { ref, inView } = useScrollReveal({ threshold: 0.35 });

  return (
    <section className="section" id="about" aria-label={profile.nav[1].label}>
      <div className="container">
        <SectionTitle title={profile.about.title} subtitle={profile.about.subtitle} />
        <div className="about-grid" ref={ref}>
          <ScrollReveal>
            <GlassCard className="about-text" style={{ padding: "1.4rem" }}>
              <span className="about-quote" aria-hidden="true">
                {profile.about.quoteMark}
              </span>
              <p>{profile.about.bio}</p>
              <div className="tag-row">
                {profile.about.traits.map((trait) => (
                  <Tag key={trait} label={trait} />
                ))}
              </div>
            </GlassCard>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="stats-grid">
              {profile.about.stats.map((stat) => (
                <GlassCard key={stat.label} className="stat-card">
                  <div className="stat-value">
                    <CountValue value={stat.value} suffix={stat.suffix} run={inView} />
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </GlassCard>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default About;
