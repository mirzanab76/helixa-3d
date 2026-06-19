import { motion } from "framer-motion";
import { fadeUp, staggerParent, smooth, viewportOnce } from "../lib/motion";
import { platform } from "../data/content";

const Platform = (): JSX.Element => {
  return (
    <section id="platform" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="mb-16 max-w-2xl"
        >
          <span className="eyebrow">Platform</span>
          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
            Teknologi di balik setiap <span className="text-accent">untai</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-emerald-50/70">
            Mesin sekuensing dan AI kami bekerja bersama untuk mengubah molekul
            menjadi makna — persis seperti heliks yang berputar di sebelah ini.
          </p>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {platform.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              transition={smooth}
              className="glass rounded-3xl p-8"
            >
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <div className="mt-4 accent-line" />
              <p className="mt-4 leading-relaxed text-emerald-50/70">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Platform;
