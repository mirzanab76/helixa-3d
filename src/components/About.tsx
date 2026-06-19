import { motion } from "framer-motion";
import { fadeUp, smooth, smoothDelay, viewportOnce } from "../lib/motion";

const About = (): JSX.Element => {
  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smooth}
        >
          <span className="eyebrow">Misi Kami</span>
          <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
            Kesehatan yang ditulis dalam <span className="text-accent">DNA Anda</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-emerald-50/70">
            Setiap manusia membawa cetak biru unik sepanjang 3,2 miliar pasang
            basa. HELIXA hadir untuk membaca, memahami, dan menerjemahkannya
            menjadi keputusan medis yang lebih baik.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-emerald-50/70">
            Kami memadukan sekuensing mutakhir dengan kecerdasan buatan untuk
            menghadirkan pengobatan presisi bagi semua orang.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={smoothDelay}
          className="glass relative overflow-hidden rounded-3xl p-12"
        >
          <div className="font-display text-7xl text-accent">“”</div>
          <p className="-mt-6 text-2xl font-medium leading-relaxed text-emerald-50/90">
            Genom bukan takdir — ia adalah peta. Tugas kami adalah membantu Anda
            membacanya.
          </p>
          <div className="mt-8 accent-line" />
          <p className="mt-6 text-sm uppercase tracking-[0.3em] text-teal-200/70">
            Dr. Lena Hart · Chief Science Officer
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
