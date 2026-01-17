import { motion, useScroll, useSpring } from "framer-motion";

export const ScrollIndicator = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-[60] pointer-events-none">
      {/* Background track */}
      <div className="absolute inset-0 bg-white/10" />

      {/* Progress bar */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#b8941f] origin-left"
        style={{ scaleX }}
        initial={{ scaleX: 0 }}
      />
    </div>
  );
};
