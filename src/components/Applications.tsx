import { motion } from "framer-motion";
import { fadeUp, staggerParent, smooth, viewportOnce } from "../lib/motion";
import { applications } from "../data/content";

const Applications = (): JSX.Element => {
  return (
    <section id="applications" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="mb-16 text-center"
        >
          <span className="eyebrow">Aplikasi Klinis</span>
          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
            Dampak di seluruh <span className="text-accent">kedokteran</span>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-6 md:grid-cols-3"
        >
          {applications.map((item) => (
            <motion.div
              key={item.name}
              variants={fadeUp}
              transition={smooth}
              className="glass rounded-2xl p-6 text-center transition hover:bg-emerald-100/10"
            >
              <div className="text-4xl">{item.icon}</div>
              <div className="mt-3 font-display text-lg">{item.name}</div>
              <div className="mt-1 text-xs text-emerald-50/55">{item.description}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Applications;
