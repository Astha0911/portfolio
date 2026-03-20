import { motion } from "framer-motion";

const GlassCard = ({ as = "div", className = "", children, ...props }) => {
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag className={`glass glass-hover ${className}`.trim()} {...props}>
      {children}
    </MotionTag>
  );
};

export default GlassCard;
