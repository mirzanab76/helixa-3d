const columns: ReadonlyArray<{ title: string; links: ReadonlyArray<string> }> = [
  { title: "Perusahaan", links: ["Tentang", "Karier", "Newsroom", "Kontak"] },
  { title: "Platform", links: ["Sekuensing", "AI Analysis", "Keamanan Data", "API"] },
  { title: "Sumber Daya", links: ["Publikasi", "Dukungan", "Privasi", "Etika"] },
];

const socials: ReadonlyArray<string> = ["LinkedIn", "X", "YouTube", "ResearchGate"];

const Footer = (): JSX.Element => {
  return (
    <footer className="relative border-t border-emerald-100/10 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-2xl font-semibold tracking-[0.2em]">HELIXA</div>
            <p className="mt-3 max-w-xs text-sm text-emerald-50/55">
              Precision Genomics · Membaca kode kehidupan untuk kesehatan yang
              lebih baik.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <div className="text-sm font-medium text-emerald-50">{column.title}</div>
              <ul className="mt-4 space-y-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-emerald-50/55 transition hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-emerald-100/10 pt-8 md:flex-row">
          <p className="text-sm text-emerald-50/45">
            © {new Date().getFullYear()} HELIXA Genomics. Semua hak dilindungi.
          </p>
          <ul className="flex gap-5">
            {socials.map((social) => (
              <li key={social}>
                <a href="#" className="text-sm text-emerald-50/60 transition hover:text-white">
                  {social}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
