import {
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaHtml5,
  FaJava,
  FaPython,
  FaReact
} from "react-icons/fa";
import { SiGooglecolab, SiJavascript, SiJupyter } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import profile from "../../data/profile";
import skillGroups, { softSkills } from "../../data/skills";
import ScrollReveal from "../effects/ScrollReveal";
import GlassCard from "../ui/GlassCard";
import SectionTitle from "../ui/SectionTitle";
import Tag from "../ui/Tag";

const iconMap = {
  FaJava,
  FaPython,
  SiJavascript,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  VscVscode,
  SiJupyter,
  SiGooglecolab
};

const Skills = () => (
  <section className="section" id="skills" aria-label={profile.nav[2].label}>
    <div className="container">
      <SectionTitle title={profile.skills.title} subtitle={profile.skills.subtitle} />
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <ScrollReveal key={group.title} delay={index * 0.06}>
            <GlassCard style={{ padding: "1.2rem" }}>
              <h3 className="skill-group-title">{group.title}</h3>
              <div className="skills-tags">
                {group.items.map((item) => (
                  <Tag key={item.name} label={item.name} icon={iconMap[item.icon]} />
                ))}
              </div>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal delay={0.2}>
        <p className="section-intro" style={{ marginBottom: "0.7rem" }}>
          {profile.skills.softSkillsTitle}
        </p>
        <div className="soft-skill-strip">
          {softSkills.map((skill) => (
            <Tag key={skill} label={skill} />
          ))}
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default Skills;
