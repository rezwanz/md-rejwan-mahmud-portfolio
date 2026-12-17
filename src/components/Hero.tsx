import { motion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import { socialLinks } from "../data/content";
import { useTypewriter } from "../hooks/useTypewriter";
import { useI18n } from "../hooks/useI18n";
import { socialIconMap } from "../lib/social-icons";
// import AuroraArcs from "./AuroraArcs";

/** Hand-drawn style wavy line shown under the hero intro. */
const SQUIGGLE_PATH =
  "M2 9 Q7.25 1 12.5 9 T23 9 T33.5 9 T44 9 T54.5 9 T65 9 T75.5 9 T86 9 T96.5 9 T107 9 T117.5 9 T128 9 T138.5 9 T149 9";

export default function Hero() {
  const { t, tList } = useI18n();
  const role = useTypewriter(tList("hero.roles"));

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-blob absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl md:h-96 md:w-96" />
        <div className="animate-blob absolute right-10 top-1/2 h-56 w-56 rounded-full bg-primary-light/20 blur-3xl [animation-delay:4s]" />
      </div>

      {/*<AuroraArcs />*/}

      <div className="mx-auto max-w-6xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-heading text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
        >
          {t("hero.greeting")}{" "}
          <span className="text-gradient">{t("common.name")}</span>!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-3 min-h-10 font-heading text-2xl font-semibold text-muted sm:text-3xl"
        >
          {role}
          <span className="animate-pulse text-primary">|</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-5 max-w-xl text-base text-text-light/80 sm:text-lg dark:text-text/80"
        >
          {t("hero.tagline")}
        </motion.p>

        <svg
          aria-hidden
          viewBox="0 0 151 18"
          fill="none"
          className="mt-6 h-[18px] w-[151px] text-primary"
        >
          <motion.path
            d={SQUIGGLE_PATH}
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.35, ease: "easeInOut" }}
          />
        </svg>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-all hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/25"
          >
            {t("hero.cta_projects")}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 rounded-full border border-border-light px-6 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary dark:border-border"
          >
            <Mail size={16} />
            {t("hero.cta_contact")}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10"
        >
          <p className="font-heading text-base font-semibold text-text-light dark:text-text">
            {t("hero.find_me")}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = socialIconMap[link.icon];
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.icon === "mail" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={link.label}
                  className="rounded-full border border-border-light p-2.5 text-text-light/70 transition-colors hover:border-primary hover:text-primary dark:border-border dark:text-text/70"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
