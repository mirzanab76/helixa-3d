import { forwardRef } from "react";
import { motion } from "framer-motion";
import { fadeUp, smooth, viewportOnce } from "../lib/motion";

const descriptors: ReadonlyArray<{ label: string; value: string }> = [
  { label: "Cakupan", value: "30x whole genome" },
  { label: "Pasang basa", value: "3,2 miliar" },
  { label: "Varian", value: "4-5 juta / genom" },
  { label: "Akurasi", value: "99,9% (Q40)" },
];

const Showcase = forwardRef<HTMLElement>((_props, ref): JSX.Element => {
  return (
    <section id="showcase" ref={ref} className="relative px-6 py-36">
      <div className="mx-auto max-w-6xl text-center">
        <motion.span
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="eyebrow"
        >
          Heliks Ganda
        </motion.span>
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
          className="mx-auto mt-4 max-w-2xl text-4xl font-semibold md:text-6xl"
        >
          Molekul yang mendefinisikan <span className="text-accent">Anda</span>
        </motion.h2>
      </div>

      {/* Ruang agar helix DNA 3D (canvas di belakang) menjadi fokus utama */}
      <div aria-hidden className="h-[55vh]" />

      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-emerald-100/10 bg-emerald-100/10 md:grid-cols-4">
        {descriptors.map((item) => (
          <motion.div
            key={item.label}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            transition={smooth}
            className="bg-[#04120e] p-6 text-center"
          >
            <div className="text-xs uppercase tracking-[0.2em] text-teal-200/60">{item.label}</div>
            <div className="mt-2 font-display text-lg">{item.value}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
});

Showcase.displayName = "Showcase";
export default Showcase;
