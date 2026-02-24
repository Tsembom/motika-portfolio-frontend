import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "../components/ui/ProjectCard";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { useProjects } from "../hooks/useProjects";
import { useCategories } from "../hooks/useCategories";

export const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Fetch categories using TanStack Query
  const { data: categoriesData } = useCategories();

  // Fetch projects based on selected category
  const {
    data: projectsData,
    isLoading,
    error,
  } = useProjects(
    selectedCategory === "All" ? {} : { category: selectedCategory },
  );

  // Extract categories for filter buttons
  const categories = categoriesData?.data.categories
    ? [
        "All",
        ...categoriesData.data.categories
          .filter((cat) => cat.projectCount > 0)
          .sort((a, b) => a.sortOrder - b.sortOrder)
          .map((cat) => cat.name),
      ]
    : ["All", "Branding", "Editorial", "Digital", "Packaging"];

  // Extract projects from response
  const projects = projectsData?.data.projects || [];

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen py-20">
      <section className="px-6 mb-16">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-6xl font-light mb-8 tracking-tight"
          >
            Œuvres <span className="gold-gradient">Sélectionnées</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl text-white/70 font-light leading-relaxed max-w-3xl mx-auto"
          >
            Une collection soigneusement sélectionnée d’histoires visuelles,
            chacune conçue avec précision et intention. Découvrez l’alliance de
            la créativité et de la stratégie à travers différentes disciplines.
          </motion.p>
        </div>
      </section>

      <section className="px-6 mb-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 mb-8"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCategoryChange(category)}
                className={`px-6 py-3 text-sm font-light cursor-pointer tracking-wide transition-all duration-300 border border-white/20 hover:border-[#d4af37] ${
                  selectedCategory === category
                    ? "bg-[#d4af37] text-black border-[#d4af37]"
                    : "bg-transparent text-white hover:text-[#d4af37]"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center text-white/60 font-light"
          >
            {projects.length} {projects.length === 1 ? "project" : "projects"}
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
          </motion.div>
        </div>
      </section>

      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          {error ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-6">⚠️</div>
              <h3 className="text-2xl font-light mb-4 text-white/80">
                Une erreur est survenue
              </h3>
              <p className="text-white/60 font-light mb-8">
                {error instanceof Error
                  ? error.message
                  : "Échec du chargement des projets"}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-[#d4af37] text-black font-light tracking-wide hover:bg-[#b8941f] transition-colors duration-300"
              >
                Réessayer
              </motion.button>
            </motion.div>
          ) : isLoading ? (
            <div className="flex justify-center py-20">
              <LoadingSpinner size="lg" />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {projects.map((project, index) => (
                  <motion.div
                    key={project._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1,
                      ease: "easeOut",
                    }}
                  >
                    <ProjectCard
                      id={project._id}
                      title={project.title}
                      category={project.category}
                      coverImage={project.coverImage}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          {!isLoading && !error && projects.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-6">🎨</div>
              <h3 className="text-2xl font-light mb-4 text-white/80">
                Aucun projet trouvé
              </h3>
              <p className="text-white/60 font-light mb-8">
                Aucun projet ne correspond à la catégorie sélectionnée. Essayez
                un autre filtre.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCategoryChange("All")}
                className="px-6 py-3 bg-[#d4af37] text-black font-light tracking-wide hover:bg-[#b8941f] transition-colors duration-300"
              >
                Voir tous les projets
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>

      <section className="px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-light mb-6 tracking-tight">
            Un projet en <span className="gold-gradient">tête</span> ?
          </h2>
          <p className="text-lg text-white/70 font-light mb-8 max-w-2xl mx-auto">
            Collaborons pour créer quelque chose d’extraordinaire. Chaque grand
            projet commence par une conversation.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => (window.location.href = "/contact")}
            className="px-8 py-4 bg-[#d4af37] text-black cursor-pointer font-light tracking-wide hover:bg-[#b8941f] transition-all duration-300 hover:shadow-lg hover:shadow-[#d4af37]/20"
          >
            Lancer un projet
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
};
