import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  coverImage: string;
  className?: string;
}

export const ProjectCard = ({
  id,
  title,
  category,
  coverImage,
  className = "",
}: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`group relative overflow-hidden bg-gray-900 ${className}`}
    >
      <Link to={`/projects/${id}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <motion.img
            src={coverImage}
            alt={title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />

          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100"
            transition={{ duration: 0.3 }}
          />

          {/* Gold border on hover */}
          <motion.div
            className="absolute inset-0 border-2 border-[#d4af37] opacity-0 group-hover:opacity-100"
            initial={{ scale: 0.8 }}
            whileHover={{ scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </div>

        {/* Content */}
        <motion.div
          className="p-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.p
            className="text-sm font-light text-[#d4af37] tracking-wide uppercase mb-2"
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
          >
            {category}
          </motion.p>

          <motion.h3
            className="text-xl font-light text-white group-hover:text-[#d4af37] transition-colors duration-300"
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
          >
            {title}
          </motion.h3>
        </motion.div>

        {/* View Project Arrow */}
        <motion.div
          className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100"
          initial={{ x: 20 }}
          whileHover={{ x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <svg
            className="w-6 h-6 text-[#d4af37]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </motion.div>
      </Link>
    </motion.div>
  );
};
