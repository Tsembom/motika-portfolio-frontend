import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Button } from "../components/ui/Button";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { useContactSubmit } from "../hooks/useContact";
import type { ContactFormData } from "../services/contactService";

export const ContactPage = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { mutate: submitContact, isPending } = useContactSubmit();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({ mode: "onChange" });

  const onSubmit = async (data: ContactFormData) => {
    submitContact(data, {
      onSuccess: () => {
        setIsSubmitted(true);
        reset();
      },
      onError: (error) => {
        console.error("Erreur lors de l'envoi du formulaire :", error);
        alert("Échec de l'envoi du message. Veuillez réessayer.");
      },
    });
  };

  const socialLinks = [
    {
      name: "Email",
      url: "mailto:hello@motika.com",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/1234567890",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      url: "https://instagram.com/motika",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/motika",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-md mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="w-20 h-20 bg-[#d4af37] rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <svg
              className="w-10 h-10 text-black"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </motion.div>

          <h1 className="text-3xl font-light mb-4 tracking-tight">
            Message envoyé !
          </h1>
          <p className="text-white/70 font-light mb-8 leading-relaxed">
            Merci pour votre message. Je vous répondrai dans les 24 heures.
          </p>

          <Button variant="outline" onClick={() => setIsSubmitted(false)}>
            Envoyer un autre message
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="px-6 mb-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-6xl font-light mb-8 tracking-tight"
          >
            Entrons en <span className="gold-gradient">Contact</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl text-white/70 font-light leading-relaxed max-w-3xl mx-auto"
          >
            Vous avez un projet en tête ? J’aimerais connaître votre vision et
            voir comment nous pouvons la concrétiser grâce à un design réfléchi.
          </motion.p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <h2 className="text-3xl font-light mb-8 tracking-tight">
              Envoyer un message
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-light text-white/80 mb-2 tracking-wide"
                >
                  Nom *
                </label>
                <input
                  type="text"
                  id="name"
                  {...register("name", {
                    required: "Le nom est requis",
                    minLength: {
                      value: 2,
                      message: "Le nom doit contenir au moins 2 caractères",
                    },
                  })}
                  className={`w-full px-4 py-3 bg-transparent border-2 rounded-none font-light tracking-wide transition-all duration-300 focus:outline-none ${
                    errors.name
                      ? "border-red-500 focus:border-red-400"
                      : "border-[#d4af37] focus:border-[#b8941f] hover:border-[#b8941f]"
                  }`}
                  placeholder="Votre nom complet"
                />
                {errors.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-2 font-light"
                  >
                    {errors.name.message}
                  </motion.p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-light text-white/80 mb-2 tracking-wide"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  {...register("email", {
                    required: "L'email est requis",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Veuillez entrer une adresse email valide",
                    },
                  })}
                  className={`w-full px-4 py-3 bg-transparent border-2 rounded-none font-light tracking-wide transition-all duration-300 focus:outline-none ${
                    errors.email
                      ? "border-red-500 focus:border-red-400"
                      : "border-[#d4af37] focus:border-[#b8941f] hover:border-[#b8941f]"
                  }`}
                  placeholder="votre.email@example.com"
                />
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-2 font-light"
                  >
                    {errors.email.message}
                  </motion.p>
                )}
              </div>

              {/* Subject Field */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-light text-white/80 mb-2 tracking-wide"
                >
                  Sujet *
                </label>
                <input
                  type="text"
                  id="subject"
                  {...register("subject", {
                    required: "Le sujet est requis",
                    minLength: {
                      value: 5,
                      message: "Le sujet doit contenir au moins 5 caractères",
                    },
                  })}
                  className={`w-full px-4 py-3 bg-transparent border-2 rounded-none font-light tracking-wide transition-all duration-300 focus:outline-none ${
                    errors.subject
                      ? "border-red-500 focus:border-red-400"
                      : "border-[#d4af37] focus:border-[#b8941f] hover:border-[#b8941f]"
                  }`}
                  placeholder="Quel est le sujet ?"
                />
                {errors.subject && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-2 font-light"
                  >
                    {errors.subject.message}
                  </motion.p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-light text-white/80 mb-2 tracking-wide"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  {...register("message", {
                    required: "Le message est requis",
                    minLength: {
                      value: 10,
                      message:
                        "Le message doit contenir au moins 10 caractères",
                    },
                  })}
                  rows={6}
                  className={`w-full px-4 py-3 bg-transparent border-2 rounded-none font-light tracking-wide transition-all duration-300 focus:outline-none resize-none ${
                    errors.message
                      ? "border-red-500 focus:border-red-400"
                      : "border-[#d4af37] focus:border-[#b8941f] hover:border-[#b8941f]"
                  }`}
                  placeholder="Parlez-moi de votre projet, vos objectifs, votre planning et toutes vos exigences spécifiques..."
                />
                {errors.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-2 font-light"
                  >
                    {errors.message.message}
                  </motion.p>
                )}
              </div>

              {/* Submit Button */}
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isPending}
                  className="w-full"
                >
                  {isPending ? (
                    <div className="flex items-center justify-center">
                      <LoadingSpinner size="sm" className="mr-2" />
                      Envoi...
                    </div>
                  ) : (
                    "Envoyer le message"
                  )}
                </Button>
              </motion.div>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="lg:pl-8"
          >
            <h2 className="text-3xl font-light mb-8 tracking-tight">
              Prendre contact
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-light mb-4 text-[#d4af37]">
                  Contact direct
                </h3>
                <div className="space-y-3">
                  <p className="text-white/80 font-light">
                    <span className="text-white/60">Email :</span>{" "}
                    hello@motika.com
                  </p>
                  <p className="text-white/80 font-light">
                    <span className="text-white/60">WhatsApp :</span> +1 (234)
                    567-8900
                  </p>
                  <p className="text-white/80 font-light">
                    <span className="text-white/60">Temps de réponse :</span>{" "}
                    Sous 24 heures
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-light mb-4 text-[#d4af37]">
                  Réseaux
                </h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2, scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all duration-300"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-light mb-4 text-[#d4af37]">
                  Types de projets
                </h3>
                <div className="space-y-2 text-white/70 font-light">
                  <p>• Identité de marque & systèmes visuels</p>
                  <p>• Design éditorial & publication</p>
                  <p>• Design digital & web</p>
                  <p>• Packaging & design produit</p>
                  <p>• Direction artistique & stratégie créative</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-light mb-4 text-[#d4af37]">
                  Mon processus
                </h3>
                <div className="space-y-3 text-white/70 font-light">
                  <div className="flex items-start">
                    <span className="text-[#d4af37] mr-3">1.</span>Découverte &
                    session stratégique
                  </div>
                  <div className="flex items-start">
                    <span className="text-[#d4af37] mr-3">2.</span>Développement
                    & exploration de concepts
                  </div>
                  <div className="flex items-start">
                    <span className="text-[#d4af37] mr-3">3.</span>Affinement &
                    itérations du design
                  </div>
                  <div className="flex items-start">
                    <span className="text-[#d4af37] mr-3">4.</span>Livraison
                    finale & mise en œuvre
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
