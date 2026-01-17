import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "../components/ui/Button";

export const AboutPage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <div ref={containerRef} className="min-h-screen">
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-6xl font-light mb-8 tracking-tight"
          >
            About <span className="gold-gradient">Motika</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl text-white/70 font-light leading-relaxed"
          >
            Where creativity meets precision in the art of visual storytelling.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Portrait Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative"
            >
              {/* Portrait Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg">
                {/* Placeholder for portrait image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: [1, 1.05, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-32 h-32 bg-[#d4af37]/20 rounded-full flex items-center justify-center"
                  >
                    <svg
                      className="w-16 h-16 text-[#d4af37]/60"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </motion.div>
                </div>

                {/* Gold accent border */}
                <motion.div
                  className="absolute inset-0 border-2 border-[#d4af37]/20 rounded-lg"
                  whileHover={{ borderColor: "rgba(212, 175, 55, 0.4)" }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Floating decorative elements */}
              <motion.div
                style={{ y }}
                className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-full opacity-20 blur-xl"
              />
              <motion.div
                style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
                className="absolute -bottom-4 -left-4 w-8 h-8 bg-[#d4af37] rounded-full opacity-40"
              />
            </motion.div>

            {/* Bio Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="space-y-8"
            >
              {/* Philosophy Section */}
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-2xl font-light mb-6 text-[#d4af37] tracking-wide"
                >
                  Design Philosophy
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-lg font-light leading-relaxed text-white/80 mb-6"
                >
                  I believe that great design is not just about making things
                  look beautiful—it's about creating meaningful connections
                  between brands and their audiences. Every project is an
                  opportunity to tell a story, evoke emotion, and inspire
                  action.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-lg font-light leading-relaxed text-white/80"
                >
                  My approach combines strategic thinking with artistic vision,
                  ensuring that every design decision serves both aesthetic and
                  functional purposes. I draw inspiration from minimalism,
                  typography, and the subtle interplay of light and shadow.
                </motion.p>
              </div>

              {/* Experience Section */}
              <div>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-xl font-light mb-4 text-[#d4af37] tracking-wide"
                >
                  Experience & Expertise
                </motion.h3>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="space-y-3 text-white/70 font-light"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full"></div>
                    <span>Brand Identity & Visual Systems</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full"></div>
                    <span>Editorial & Publication Design</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full"></div>
                    <span>Digital & Web Design</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full"></div>
                    <span>Packaging & Product Design</span>
                  </div>
                </motion.div>
              </div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="pt-8"
              >
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => (window.location.href = "/contact")}
                  className="mr-4"
                >
                  Let's Work Together
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => (window.location.href = "/projects")}
                >
                  View Projects
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-light mb-6 tracking-tight">
              Core <span className="gold-gradient">Values</span>
            </h2>
            <p className="text-lg text-white/70 font-light max-w-2xl mx-auto">
              The principles that guide every creative decision and client
              collaboration.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Precision",
                description:
                  "Every element serves a purpose. Every detail matters. Precision in design creates clarity in communication.",
                icon: "⚡",
              },
              {
                title: "Authenticity",
                description:
                  "Genuine design resonates. I help brands find and express their true voice through visual storytelling.",
                icon: "✨",
              },
              {
                title: "Innovation",
                description:
                  "Pushing boundaries while respecting timeless principles. Innovation balanced with proven design fundamentals.",
                icon: "🎯",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                  ease: "easeOut",
                }}
                whileHover={{ y: -8 }}
                className="text-center p-8 bg-white/5 rounded-lg border border-white/10 hover:border-[#d4af37]/30 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-light mb-4 text-[#d4af37]">
                  {value.title}
                </h3>
                <p className="text-white/70 font-light leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-light mb-6 tracking-tight">
            Ready to Create Something{" "}
            <span className="gold-gradient">Extraordinary</span>?
          </h2>
          <p className="text-lg text-white/70 font-light mb-8 max-w-2xl mx-auto">
            Let's discuss your vision and explore how we can bring it to life
            through thoughtful, impactful design.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => (window.location.href = "/contact")}
          >
            Start a Conversation
          </Button>
        </motion.div>
      </section>
    </div>
  );
};
