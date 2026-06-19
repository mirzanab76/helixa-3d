import { motion } from "framer-motion";
import { fadeUp, staggerParent, smooth, viewportOnce } from "../lib/motion";
import { solutions } from "../data/content";

const Solutions = (): JSX.Element => {
  return (
    <section id="solutions" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="mb-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="eyebrow">Solusi</span>
            <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
              Genomik untuk setiap <span className="text-accent">kebutuhan</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-emerald-50/60">
            Dari pencegahan hingga diagnosis, panel kami mencakup seluruh
            perjalanan kesehatan Anda.
          </p>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {solutions.map((solution) => (
            <motion.div
              key={solution.name}
              variants={fadeUp}
              transition={smooth}
              className="group glass overflow-hidden rounded-3xl p-5 transition hover:-translate-y-2"
            >
              <div
                className={`relative mb-5 flex h-44 items-center justify-center rounded-2xl bg-gradient-to-br ${solution.gradient}`}
              >
                <span className="text-5xl">🧬</span>
              </div>
              <h3 className="font-display text-xl">{solution.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-50/60">{solution.description}</p>
              <div className="mt-4 text-sm text-teal-200/70 transition group-hover:text-teal-100">
                Pelajari →
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Solutions;
