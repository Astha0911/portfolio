import { motion as Motion } from "framer-motion";

const AnimatedText = ({ text, className = "", stagger = 0.045 }) => (
  <Motion.span
    className={className}
    initial="hidden"
    animate="visible"
    variants={{
      hidden: {},
      visible: { transition: { staggerChildren: stagger, delayChildren: 0.15 } }
    }}
  >
    {text.split("").map((char, index) => (
      <Motion.span
        key={`${char}-${index}`}
        variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
        style={{ display: "inline-block", whiteSpace: char === " " ? "pre" : "normal" }}
      >
        {char}
      </Motion.span>
    ))}
  </Motion.span>
);

export default AnimatedText;
