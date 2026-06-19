import { motion } from "framer-motion";
import { fadeUp, smooth, smoothSlow, smoothDelay, smoothDelay2 } from "../lib/motion";

const Hero = (): JSX.Element => {
  return (
    <section id="hero" className="relative flex min-h-screen items-center">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-2">
        <div className="flex flex-col justify-center">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={smooth}
            className="eyebrow mb-6"
          >
            Precision Genomics
          </motion.span>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={smoothSlow}
            className="text-6xl font-semibold leading-[1.05] md:text-8xl"
          >
            Membaca kode <span className="text-accent">kehidupan</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={smoothDelay}
            className="mt-8 max-w-md text-lg leading-relaxed text-emerald-50/70"
          >
            HELIXA menerjemahkan genom Anda menjadi wawasan kesehatan yang dapat
            ditindaklanjuti — membuka era pengobatan yang benar-benar personal.
          </motion.p>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={smoothDelay2}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#solutions"
              className="rounded-full bg-teal-300 px-8 py-3 font-medium tracking-wide text-[#04120e] transition hover:bg-teal-200"
            >
              Lihat solusi
            </a>
            <a
              href="#platform"
              className="rounded-full border border-emerald-100/30 px-8 py-3 font-medium tracking-wide text-emerald-50 transition hover:bg-emerald-100/10"
            >
              Platform kami
            </a>
          </motion.div>
        </div>
        <div aria-hidden className="hidden md:block" />
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.35em] text-emerald-50/40">
        Scroll
      </div>
    </section>
  );
};

export default Hero;
