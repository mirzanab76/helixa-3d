const links: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Tentang", href: "#about" },
  { label: "Platform", href: "#platform" },
  { label: "Solusi", href: "#solutions" },
  { label: "Proses", href: "#process" },
];

const Navbar = (): JSX.Element => {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-emerald-100/10 bg-[#04120e]/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="font-display text-2xl font-semibold tracking-[0.2em]">
          HELIXA
        </a>
        <ul className="hidden gap-10 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm tracking-wide text-emerald-50/70 transition hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#cta"
          className="rounded-full border border-teal-300/40 px-5 py-2 text-sm tracking-wide text-teal-100 transition hover:bg-teal-300/10"
        >
          Mulai
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
