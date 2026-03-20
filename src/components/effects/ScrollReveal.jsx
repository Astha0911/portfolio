import { motion } from "framer-motion";
import useScrollReveal from "../../hooks/useScrollReveal";
import { revealVariants } from "../../utils/constants";

const ScrollReveal = ({ children, className = "", delay = 0, as = "div" }) => {
  const { ref, inView } = useScrollReveal();
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={revealVariants}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
};

export default ScrollReveal;
