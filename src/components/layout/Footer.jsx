import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope
};

const Footer = ({ footer }) => (
  <footer className="footer">
    <div className="container">
      <div className="footer-links">
        {footer.social.map((item) => {
          const Icon = iconMap[item.type];
          return (
            <a
              key={item.type}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className="glass-button focus-outline"
              aria-label={item.label}
            >
              <Icon aria-hidden="true" />
            </a>
          );
        })}
      </div>
      <p>{footer.note}</p>
    </div>
  </footer>
);

export default Footer;
