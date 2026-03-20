import { motion as Motion } from "framer-motion";

const SectionTitle = ({ title, subtitle }) => (
  <div>
    <Motion.h2
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.7 }}
      style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)" }}
    >
      {title}
    </Motion.h2>
    <Motion.span
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      style={{
        display: "inline-block",
        width: "72px",
        height: "1px",
        marginTop: "0.4rem",
        background: "linear-gradient(90deg, var(--color-mint), transparent)",
        transformOrigin: "left"
      }}
    />
    {subtitle ? <p className="section-intro">{subtitle}</p> : null}
  </div>
);

export default SectionTitle;
