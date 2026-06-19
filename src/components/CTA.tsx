import { motion } from "framer-motion";
import { scaleIn, smooth, viewportOnce } from "../lib/motion";

const CTA = (): JSX.Element => {
  return (
    <section id="cta" className="relative px-6 py-32">
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        transition={smooth}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-emerald-100/15 bg-gradient-to-br from-teal-300/15 via-emerald-100/5 to-[#04120e] p-12 text-center md:p-16"
      >
        <span className="eyebrow">Mulai Perjalanan Anda</span>
        <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold md:text-5xl">
          Buka rahasia <span className="text-accent">genom Anda</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-emerald-50/65">
          Daftar untuk akses awal ke platform genomik klinis kami dan konsultasi
          dengan ahli genetika.
        </p>
        <form
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(event) => event.preventDefault()}
        >
          <input
            type="email"
            required
            placeholder="Alamat email Anda"
            className="w-full rounded-full border border-emerald-100/20 bg-white/5 px-5 py-3 text-sm text-emerald-50 outline-none placeholder:text-emerald-50/40 focus:border-teal-300/50"
          />
          <button
            type="submit"
            className="rounded-full bg-teal-300 px-7 py-3 font-medium tracking-wide text-[#04120e] transition hover:bg-teal-200"
          >
            Daftar
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default CTA;
