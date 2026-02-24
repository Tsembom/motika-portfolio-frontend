import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "../components/ui/Button";
import { FiStar, FiTarget, FiZap } from "react-icons/fi";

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
            À propos de <span className="gold-gradient">Motika</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl text-white/70 font-light leading-relaxed"
          >
            Là où la créativité rencontre la précision dans l'art du récit
            visuel.
          </motion.p>
        </div>
      </section>
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative aspect-4/5 overflow-hidden bg-linear-to-br from-gray-800 to-gray-900 rounded-lg">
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

                <motion.div
                  className="absolute inset-0 border-2 border-[#d4af37]/20 rounded-lg"
                  whileHover={{ borderColor: "rgba(212, 175, 55, 0.4)" }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Floating decorative elements */}
              <motion.div
                style={{ y }}
                className="absolute -top-8 -right-8 w-16 h-16 bg-linear-to-br from-[#d4af37] to-[#b8941f] rounded-full opacity-20 blur-xl"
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
                  Philosophie du design
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-lg font-light leading-relaxed text-white/80 mb-6"
                >
                  Je crois qu’un excellent design ne consiste pas seulement à
                  rendre les choses belles, mais à créer des liens significatifs
                  entre les marques et leur audience. Chaque projet est une
                  occasion de raconter une histoire, de susciter des émotions et
                  d’inspirer l’action.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-lg font-light leading-relaxed text-white/80"
                >
                  Mon approche allie réflexion stratégique et vision artistique,
                  garantissant que chaque choix de design répond à la fois à des
                  objectifs esthétiques et fonctionnels. Je m’inspire du
                  minimalisme, de la typographie et des jeux subtils de lumière
                  et d’ombre.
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
                  Expérience & Expertise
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
                    <span>Identité de marque & Systèmes visuels</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full"></div>
                    <span>Design éditorial & publications</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full"></div>
                    <span>Design digital & web</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full"></div>
                    <span>Packaging & design produit</span>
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
                  Travaillons ensemble
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => (window.location.href = "/projects")}
                >
                  Voir les projets
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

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
              Valeurs <span className="gold-gradient">Fondamentales</span>
            </h2>
            <p className="text-lg text-white/70 font-light max-w-2xl mx-auto">
              Les principes qui guident chaque décision créative et
              collaboration client.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Précision",
                description:
                  "Chaque élément a un but. Chaque détail compte. La précision dans le design crée de la clarté dans la communication.",
                icon: <FiZap className="text-4xl mb-4 mx-auto" />,
              },
              {
                title: "Authenticité",
                description:
                  "Un design authentique résonne. J’aide les marques à trouver et exprimer leur vraie voix à travers le récit visuel.",
                icon: <FiStar className="text-4xl mb-4 mx-auto" />,
              },
              {
                title: "Innovation",
                description:
                  "Repousser les limites tout en respectant des principes intemporels. L’innovation équilibrée avec les fondamentaux du design.",
                icon: <FiTarget className="text-4xl mb-4 mx-auto" />,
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
                {value.icon}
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
      {/* Section CTA Contact */}
      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-light mb-6 tracking-tight">
            Prêt à créer quelque chose de{" "}
            <span className="gold-gradient">Extraordinaire</span> ?
          </h2>
          <p className="text-lg text-white/70 font-light mb-8 max-w-2xl mx-auto">
            Discutons de votre vision et voyons comment nous pouvons la
            concrétiser à travers un design réfléchi et impactant.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => (window.location.href = "/contact")}
          >
            Commencer la conversation
          </Button>
        </motion.div>
      </section>
    </div>
  );
};
