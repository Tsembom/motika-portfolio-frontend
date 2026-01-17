import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ImageGallery } from "../components/ui/ImageGallery";
import { Button } from "../components/ui/Button";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { useProject } from "../hooks/useProjects";

export const ProjectDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { scrollY } = useScroll();

  // Fetch project using TanStack Query
  const { data, isLoading, error } = useProject(id || "");

  const project = data?.data.project;
  const relatedProjects = data?.data.relatedProjects || [];

  const y = useTransform(scrollY, [0, 300], [0, -50]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0.8]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-light mb-4">
            {error instanceof Error ? error.message : "Project Not Found"}
          </h1>
          <p className="text-white/70 mb-8">
            The project you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/projects">
            <Button variant="primary">Back to Projects</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <motion.div
          style={{ y, opacity }}
          className="absolute inset-0 opacity-10"
        >
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-br from-[#d4af37] to-transparent rounded-full blur-3xl" />
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <Link
              to="/projects"
              className="inline-flex items-center text-[#d4af37] hover:text-white transition-colors duration-300 mb-8"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Projects
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Project Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-[#d4af37] font-light tracking-wide uppercase mb-4"
              >
                {project.category}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-4xl md:text-5xl font-light mb-6 tracking-tight leading-tight"
              >
                {project.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-lg text-white/80 font-light leading-relaxed mb-8"
              >
                {project.description}
              </motion.p>

              {/* Project Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="space-y-4 mb-8"
              >
                {project.client && (
                  <div className="flex items-center">
                    <span className="text-[#d4af37] font-light w-20">
                      Client:
                    </span>
                    <span className="text-white/80 font-light">
                      {project.client}
                    </span>
                  </div>
                )}
                <div className="flex items-center">
                  <span className="text-[#d4af37] font-light w-20">Year:</span>
                  <span className="text-white/80 font-light">
                    {project.year}
                  </span>
                </div>
                {project.services && project.services.length > 0 && (
                  <div className="flex items-start">
                    <span className="text-[#d4af37] font-light w-20 mt-1">
                      Services:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {project.services.map(
                        (service: string, index: number) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-white/10 text-white/80 text-sm font-light rounded-full"
                          >
                            {service}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="relative"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-gray-900">
                <motion.img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Description */}
      {project.fullDescription && (
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="prose prose-lg prose-invert max-w-none"
            >
              {project.fullDescription
                .split("\n\n")
                .map((paragraph: string, index: number) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="text-lg font-light leading-relaxed text-white/80 mb-6"
                  >
                    {paragraph}
                  </motion.p>
                ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Image Gallery */}
      {project.images && project.images.length > 0 && (
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-light mb-12 text-center tracking-tight"
            >
              Project <span className="gold-gradient">Gallery</span>
            </motion.h2>

            <ImageGallery images={project.images} alt={project.title} />
          </div>
        </section>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-20 px-6 border-t border-white/10">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-light mb-12 text-center tracking-tight"
            >
              Related <span className="gold-gradient">Projects</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProjects.map((relatedProject, index) => (
                <motion.div
                  key={relatedProject._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link
                    to={`/projects/${relatedProject._id}`}
                    className="block group"
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-lg bg-gray-900 mb-4">
                      <img
                        src={relatedProject.coverImage}
                        alt={relatedProject.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="text-lg font-light mb-2 group-hover:text-[#d4af37] transition-colors duration-300">
                      {relatedProject.title}
                    </h3>
                    <p className="text-white/60 text-sm font-light">
                      {relatedProject.category}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Project Navigation */}
      <section className="py-20 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center">
            {/* Back to Projects */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link to="/projects">
                <Button variant="outline">All Projects</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-6 bg-white/5">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-light mb-6 tracking-tight">
            Like What You <span className="gold-gradient">See</span>?
          </h2>
          <p className="text-lg text-white/70 font-light mb-8 max-w-2xl mx-auto">
            Let's discuss how we can create something equally impactful for your
            brand.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => (window.location.href = "/contact")}
          >
            Start Your Project
          </Button>
        </motion.div>
      </section>
    </div>
  );
};
