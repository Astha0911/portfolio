import { useInView } from "react-intersection-observer";

const useScrollReveal = (options = {}) => {
  const { threshold = 0.2, triggerOnce = true, rootMargin = "0px 0px -40px 0px" } = options;

  const { ref, inView } = useInView({
    threshold,
    triggerOnce,
    rootMargin
  });

  return { ref, inView };
};

export default useScrollReveal;
