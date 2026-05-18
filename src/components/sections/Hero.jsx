import { motion as Motion } from "framer-motion";
import { FaArrowDown, FaDownload } from "react-icons/fa";
import {
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaPython,
  FaReact
} from "react-icons/fa";
import { SiGooglecolab, SiJavascript, SiJupyter } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import profile from "../../data/profile";
import useTypewriter from "../../hooks/useTypewriter";
import AnimatedText from "../ui/AnimatedText";
import Button from "../ui/Button";
import ScrollReveal from "../effects/ScrollReveal";

const heroTechIcons = [
  FaJava,
  FaPython,
  SiJavascript,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  VscVscode,
  SiJupyter,
  SiGooglecolab
];

const Hero = () => {
  const typedText = useTypewriter(profile.person.typedRoles);

  return (
    <section className="section" id="hero" aria-label={profile.nav[0].label}>
      <div className="container hero-grid">
        <ScrollReveal>
          <p className="hero-greeting">{profile.hero.greeting}</p>
          <h1 className="hero-name">
            <AnimatedText text={profile.person.fullName} />
          </h1>
          <p className="hero-subtitle">{typedText}</p>
          <p className="hero-summary">{profile.person.summary}</p>
          <div className="hero-actions">
            <Button label={profile.hero.ctaPrimary} href="#projects" />
            <Button
              label={profile.resume.buttonLabel}
              href={`/${profile.resume.fileName}`}
              variant="ghost"
              icon={FaDownload}
              newTab
            />
          </div>
          <a className="hero-scroll focus-outline" href="#about" aria-label={profile.hero.scrollLabel}>
            <span>{profile.hero.scrollLabel}</span>
            <FaArrowDown style={{ animation: "bounce 1.5s ease-in-out infinite" }} aria-hidden="true" />
          </a>
        </ScrollReveal>

        <ScrollReveal className="hero-decoration" delay={0.15}>
          <div className="glass-grid">
            {heroTechIcons.map((Icon, index) => (
              <Motion.div
                key={`sq-${index}`}
                className="glass-square"
                style={{ animationDelay: `${index * 0.12}s` }}
                whileHover={{ scale: 1.03 }}
              >
                <Icon className="glass-square-icon" aria-hidden="true" />
              </Motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Hero;
