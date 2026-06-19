export interface Stat {
  value: string;
  label: string;
}

export const stats: ReadonlyArray<Stat> = [
  { value: "99.9%", label: "Akurasi sekuensing" },
  { value: "24 jam", label: "Waktu analisis" },
  { value: "3J+", label: "Genom dianalisis" },
  { value: "120+", label: "Negara terlayani" },
];

export interface PlatformFeature {
  title: string;
  description: string;
}

export const platform: ReadonlyArray<PlatformFeature> = [
  { title: "Sekuensing Generasi Ke-4", description: "Membaca seluruh genom manusia dengan biaya terendah di kelasnya." },
  { title: "AI Variant Calling", description: "Model deep-learning mengidentifikasi varian patogenik secara presisi." },
  { title: "Privasi Terenkripsi", description: "Data genetik dilindungi enkripsi end-to-end sesuai standar klinis." },
  { title: "Database 3 Miliar Varian", description: "Referensi populasi global untuk interpretasi yang akurat." },
];

export interface Solution {
  name: string;
  description: string;
  gradient: string;
}

export const solutions: ReadonlyArray<Solution> = [
  { name: "Whole Genome", description: "Pemetaan lengkap 3,2 miliar pasang basa.", gradient: "from-emerald-400/30 to-teal-900/30" },
  { name: "Onkologi Presisi", description: "Profil tumor untuk terapi target.", gradient: "from-cyan-400/30 to-blue-900/30" },
  { name: "Penyakit Langka", description: "Diagnosis untuk kondisi genetik kompleks.", gradient: "from-teal-300/30 to-emerald-900/30" },
  { name: "Skrining Prenatal", description: "Deteksi dini non-invasif yang aman.", gradient: "from-sky-300/30 to-teal-900/30" },
];

export interface Step {
  step: string;
  title: string;
  description: string;
}

export const process: ReadonlyArray<Step> = [
  { step: "01", title: "Pengambilan Sampel", description: "Sampel air liur atau darah dikumpulkan secara non-invasif." },
  { step: "02", title: "Sekuensing DNA", description: "Genom dibaca dengan instrumen presisi tinggi kami." },
  { step: "03", title: "Analisis AI", description: "Miliaran data point diinterpretasi oleh model klinis." },
  { step: "04", title: "Laporan Klinis", description: "Hasil yang dapat ditindaklanjuti diserahkan ke dokter Anda." },
];

export interface Application {
  name: string;
  icon: string;
  description: string;
}

export const applications: ReadonlyArray<Application> = [
  { name: "Onkologi", icon: "🧬", description: "Terapi kanker yang dipersonalisasi." },
  { name: "Kardiologi", icon: "❤️", description: "Risiko penyakit jantung herediter." },
  { name: "Farmakogenomik", icon: "💊", description: "Respons obat berbasis gen." },
  { name: "Neurologi", icon: "🧠", description: "Gangguan neurodegeneratif." },
  { name: "Imunologi", icon: "🛡️", description: "Profil sistem kekebalan tubuh." },
  { name: "Reproduksi", icon: "👶", description: "Perencanaan keluarga yang sehat." },
];

export interface Quote {
  quote: string;
  source: string;
}

export const partners: ReadonlyArray<Quote> = [
  { quote: "Standar baru dalam akurasi genomik klinis.", source: "NATURE MEDICINE" },
  { quote: "Mempercepat era pengobatan presisi yang sesungguhnya.", source: "THE LANCET" },
  { quote: "Platform yang mengubah cara kami mendiagnosis.", source: "JOHNS HOPKINS" },
];
