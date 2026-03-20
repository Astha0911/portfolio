export const revealVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};

export const orbitalConfig = [
  {
    id: "orb-a",
    style: {
      width: "280px",
      height: "280px",
      top: "4%",
      left: "-6%",
      background: "radial-gradient(circle, rgba(143,188,143,0.24), rgba(30,58,47,0))"
    },
    speed: 0.09,
    duration: 15
  },
  {
    id: "orb-b",
    style: {
      width: "360px",
      height: "360px",
      top: "42%",
      right: "-10%",
      background: "radial-gradient(circle, rgba(168,213,181,0.2), rgba(30,58,47,0))"
    },
    speed: 0.12,
    duration: 19
  },
  {
    id: "orb-c",
    style: {
      width: "220px",
      height: "220px",
      bottom: "-4%",
      left: "46%",
      background: "radial-gradient(circle, rgba(74,124,89,0.25), rgba(30,58,47,0))"
    },
    speed: 0.07,
    duration: 13
  }
];
