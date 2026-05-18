import { motion as Motion } from "framer-motion";

const Button = ({ label, href, variant = "solid", icon: Icon, download = false, newTab = false }) => {
  const className = variant === "ghost" ? "glass-button focus-outline ghost-btn" : "glass-button focus-outline";

  return (
    <Motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={className}
      href={href}
      download={download}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noreferrer" : undefined}
      aria-label={label}
    >
      {Icon ? <Icon aria-hidden="true" /> : null}
      <span>{label}</span>
    </Motion.a>
  );
};

export default Button;
