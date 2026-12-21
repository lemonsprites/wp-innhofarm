/**
 * Data halaman informasi publik (program, transparansi, FAQ, pengaduan).
 *
 * Sebagian informasi (laporan keuangan, laporan tahunan, nama pengurus,
 * jadwal layanan) belum tersedia secara resmi. Data tersebut ditandai
 * "dalam penyusunan" / "terbatas", bukan diisi angka atau nama yang belum
 * terverifikasi.
 */

import { aboutContent, contactInfo, socialMedia } from "@/lib/content";

/** Tanggal pembaruan konten informasi publik statis. */
export const publicInfoUpdatedAt = "21 Desember 2026";

export interface ProgramStep {
  title: string;
  description: string;
}

/** Alur kerja program — bahasa sederhana agar mudah dipahami warga. */
export const programSteps: ProgramStep[] = [
  {
    title: "Mendengar kebutuhan",
    description:
      "Kegiatan berangkat dari kebutuhan, pengalaman, dan usulan warga serta petani di lapangan.",
  },
  {
    title: "Merancang bersama",
    description:
      "Program dirancang bersama masyarakat dan pihak terkait agar sesuai kondisi lokal.",
  },
  {
    title: "Mendampingi",
    description:
      "Pelaksanaan program disertai edukasi, pendampingan, dan kolaborasi lintas sektor.",
  },
  {
    title: "Menilai & melanjutkan",
    description:
      "Hasil kegiatan dievaluasi bersama untuk perbaikan dan keberlanjutan program.",
  },
];

export interface ProgramDetail {
  title: string;
  summary: string;
  description: string;
  activities: string[];
  beneficiaries: string;
}

/** Empat fokus program lembaga dengan rincian kegiatan (bersifat umum). */
export const programDetails: ProgramDetail[] = [
  {
    title: "Inovasi Pertanian",
    summary:
      "Mengembangkan praktik pertanian yang adaptif dan sesuai kebutuhan lahan serta petani.",
    description:
      "Kami mendorong penerapan praktik dan pengetahuan pertanian yang sesuai dengan kondisi lapangan — mulai dari pengelolaan lahan, pemilihan komoditas, hingga cara budidaya yang lebih efisien dan ramah lingkungan.",
    activities: [
      "Diskusi dan pemetaan kebutuhan petani",
      "Uji coba serta pendampingan praktik budidaya",
      "Berbagi pengetahuan melalui pertemuan dan dokumentasi",
    ],
    beneficiaries: "Petani, kelompok tani, dan masyarakat desa.",
  },
  {
    title: "Pemberdayaan Masyarakat",
    summary:
      "Memperkuat kapasitas warga agar mampu mengelola usaha dan kelembagaan secara mandiri.",
    description:
      "Pemberdayaan kami lakukan melalui edukasi, pelatihan, dan pendampingan yang melibatkan warga sejak perencanaan hingga evaluasi.",
    activities: [
      "Pelatihan keterampilan dan penguatan kelompok",
      "Pendampingan pengelolaan usaha tani dan produk lokal",
      "Pertemuan warga untuk berbagi pengalaman",
    ],
    beneficiaries:
      "Masyarakat desa, kelompok tani, dan pelaku usaha kecil di bidang pertanian.",
  },
  {
    title: "Ketahanan Pangan",
    summary:
      "Memperkuat ketersediaan dan kemandirian pangan lokal melalui kolaborasi.",
    description:
      "Kami mendorong diversifikasi produksi dan pengelolaan sumber daya lokal agar pangan tetap tersedia dan terjangkau bagi masyarakat.",
    activities: [
      "Penguatan produksi pangan lokal bersama masyarakat",
      "Dukungan pengelolaan hasil panen dan distribusi",
      "Kolaborasi dengan berbagai pihak untuk kebutuhan pangan wilayah",
    ],
    beneficiaries: "Masyarakat desa, petani, dan komunitas pangan lokal.",
  },
  {
    title: "Kolaborasi Berkelanjutan",
    summary:
      "Membangun kemitraan lintas sektor yang memberi manfaat jangka panjang.",
    description:
      "Kami membuka ruang kolaborasi dengan pemerintah, akademisi, pelaku usaha, dan komunitas untuk merancang serta menjalankan program bersama.",
    activities: [
      "Forum diskusi dan perencanaan program",
      "Kemitraan kegiatan bersama",
      "Dokumentasi dan berbagi hasil kegiatan",
    ],
    beneficiaries: "Lembaga mitra, komunitas, dan masyarakat penerima manfaat.",
  },
];

/** Identitas lembaga untuk halaman Informasi Publik & Profil. */
export interface IdentityRow {
  label: string;
  value: string;
  href?: string;
}

export const organizationIdentity: IdentityRow[] = [
  {
    label: "Nama resmi",
    value: "Yayasan Mitra Innhofarm Nusantara",
  },
  {
    label: "Bentuk lembaga",
    value: "Yayasan (badan hukum)",
  },
  {
    label: aboutContent.legal.label,
    value: aboutContent.legal.value,
  },
  {
    label: "Kedudukan",
    value: "Kabupaten Ciamis, Jawa Barat",
  },
  {
    label: "Bidang kerja",
    value:
      "Pertanian, pemberdayaan masyarakat, dan ketahanan pangan",
  },
  {
    label: "Sekretariat",
    value: contactInfo.addressLines.join(", "),
  },
  {
    label: "Kontak resmi",
    value: `${contactInfo.phoneDisplay} · ${contactInfo.email}`,
  },
  {
    label: "Media sosial",
    value: socialMedia
      .map((item) => `${item.label} ${item.handle}`)
      .join(" · "),
  },
];

export type PublicDocumentStatus = "Tersedia" | "Dalam penyusunan" | "Terbatas";

export interface PublicDocument {
  name: string;
  description: string;
  status: PublicDocumentStatus;
  href?: string;
  note?: string;
}

/** Daftar dokumen/informasi publik beserta status ketersediaannya. */
export const publicDocuments: PublicDocument[] = [
  {
    name: "SK Kemenkumham",
    description: `${aboutContent.legal.value} — dasar hukum pendirian yayasan.`,
    status: "Tersedia",
    href: "/dokumentasi",
  },
  {
    name: "Profil Lembaga",
    description: "Visi, misi, nilai, dan bidang kerja lembaga.",
    status: "Tersedia",
    href: "/profil",
  },
  {
    name: "Struktur Kepengurusan",
    description: "Susunan organ dan pembagian peran dalam yayasan.",
    status: "Tersedia",
    href: "/struktur-kepengurusan",
  },
  {
    name: "Ringkasan Program",
    description: "Empat fokus program dan cara kerja kami.",
    status: "Tersedia",
    href: "/program",
  },
  {
    name: "Laporan & Transparansi",
    description: "Prinsip tata kelola dan status laporan lembaga.",
    status: "Tersedia",
    href: "/informasi-publik/laporan",
  },
  {
    name: "Laporan Tahunan",
    description: "Ringkasan pelaksanaan program dan keuangan yayasan.",
    status: "Dalam penyusunan",
    note: "Akan dipublikasikan setelah ditetapkan oleh pengurus.",
  },
  {
    name: "Laporan Keuangan",
    description: "Catatan penerimaan dan penggunaan dana yayasan.",
    status: "Terbatas",
    note: "Tersedia bagi organ yayasan dan pihak berwenang. Permintaan resmi dapat diajukan melalui sekretariat.",
  },
  {
    name: "AD/ART",
    description: "Anggaran Dasar dan Anggaran Rumah Tangga yayasan.",
    status: "Terbatas",
    note: "Dapat diminta melalui sekretariat sesuai ketentuan yang berlaku.",
  },
  {
    name: "Kebijakan Privasi",
    description: "Ketentuan pengelolaan data pengunjung situs.",
    status: "Tersedia",
    href: "/kebijakan-privasi",
  },
  {
    name: "Disclaimer",
    description: "Ketentuan informasi dan konten situs.",
    status: "Tersedia",
    href: "/disclaimer",
  },
];

export interface InfoStep {
  title: string;
  description: string;
}

/** Alur permohonan informasi publik. */
export const informationRequestSteps: InfoStep[] = [
  {
    title: "Kirim permintaan",
    description:
      "Sampaikan melalui email atau WhatsApp sekretariat. Cantumkan nama, kontak yang dapat dihubungi, dan informasi yang dibutuhkan.",
  },
  {
    title: "Kami catat & periksa",
    description:
      "Tim memeriksa kesesuaian permintaan dengan informasi yang tersedia dan ketentuan yang berlaku.",
  },
  {
    title: "Tindak lanjut",
    description:
      "Kami menghubungi kembali untuk meminta klarifikasi atau menyampaikan informasi yang dapat diberikan.",
  },
  {
    title: "Umpan balik",
    description:
      "Jika informasi tidak dapat diberikan, kami akan menjelaskan alasannya sesuai ketentuan.",
  },
];

export interface AccountabilityArea {
  title: string;
  description: string;
}

/** Area pertanggungjawaban yang dijelaskan di halaman Laporan & Transparansi. */
export const accountabilityAreas: AccountabilityArea[] = [
  {
    title: "Laporan program",
    description:
      "Perkembangan pelaksanaan, capaian, dan pembelajaran dari program yang dijalankan.",
  },
  {
    title: "Laporan keuangan",
    description:
      "Pencatatan penerimaan, pengeluaran, dan penggunaan dana yayasan.",
  },
  {
    title: "Pengawasan internal",
    description:
      "Telaah Dewan Pengawas serta arahan Dewan Pembina terhadap pengelolaan yayasan.",
  },
  {
    title: "Publikasi kegiatan",
    description:
      "Berita dan dokumentasi kegiatan agar masyarakat dapat mengikuti perkembangan.",
  },
];

export type ReportStatus =
  | "Dipublikasikan"
  | "Dalam penyusunan"
  | "Terbatas"
  | "Internal";

export interface ReportStatusItem {
  title: string;
  status: ReportStatus;
  description: string;
  href?: string;
}

export const reportStatuses: ReportStatusItem[] = [
  {
    title: "Laporan kegiatan & dokumentasi",
    status: "Dipublikasikan",
    description:
      "Dikemas melalui halaman Berita dan Dokumentasi kegiatan.",
    href: "/dokumentasi",
  },
  {
    title: "Laporan program berkala",
    status: "Dalam penyusunan",
    description:
      "Akan dipublikasikan setelah ditetapkan oleh pengurus.",
  },
  {
    title: "Laporan keuangan tahunan",
    status: "Terbatas",
    description:
      "Tersedia bagi organ yayasan dan pihak berwenang. Permintaan resmi dapat diajukan melalui sekretariat.",
  },
  {
    title: "Evaluasi internal program",
    status: "Internal",
    description:
      "Dilakukan bersama pelaksana program sebagai dasar perbaikan.",
  },
];

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    category: "Umum",
    question: "Apa itu Yayasan Mitra Innhofarm Nusantara?",
    answer:
      "Yayasan Mitra Innhofarm Nusantara adalah lembaga berbadan hukum yang bergerak di bidang pertanian, pemberdayaan masyarakat, dan ketahanan pangan. Kami berkedudukan di Kabupaten Ciamis, Jawa Barat, dan bekerja bersama petani, masyarakat desa, pemerintah, akademisi, pelaku usaha, serta komunitas.",
  },
  {
    category: "Umum",
    question: "Apakah yayasan sudah berbadan hukum?",
    answer: `Sudah. Yayasan Mitra Innhofarm Nusantara berbadan hukum yayasan berdasarkan ${aboutContent.legal.label} ${aboutContent.legal.value}. Dokumen legalitas dapat dilihat melalui halaman Dokumentasi.`,
  },
  {
    category: "Umum",
    question: "Di mana lokasi sekretariat dan bagaimana cara berkunjung?",
    answer: `Sekretariat kami berada di ${contactInfo.addressLines.join(", ")}. Kunjungan sebaiknya dikonfirmasi terlebih dahulu melalui WhatsApp atau email agar tim yang sesuai dapat menerima Anda. Peta lokasi tersedia di halaman Kontak.`,
  },
  {
    category: "Program & Kegiatan",
    question: "Apa saja bidang kerja yayasan?",
    answer:
      "Saat ini terdapat empat fokus kerja: inovasi pertanian, pemberdayaan masyarakat, ketahanan pangan, dan kolaborasi berkelanjutan. Rincian kegiatan tersedia di halaman Program & Layanan.",
  },
  {
    category: "Program & Kegiatan",
    question: "Bagaimana program yayasan dijalankan?",
    answer:
      "Program berangkat dari kebutuhan warga dan petani di lapangan. Kami merancang kegiatan bersama masyarakat, mendampingi pelaksanaannya melalui edukasi dan kolaborasi, lalu mengevaluasi hasilnya bersama.",
  },
  {
    category: "Program & Kegiatan",
    question: "Apakah ada kegiatan rutin yang bisa diikuti?",
    answer:
      "Jadwal dan bentuk kegiatan menyesuaikan kebutuhan lapangan serta kesepakatan dengan mitra. Kabar kegiatan terbaru dapat diikuti melalui halaman Berita dan Dokumentasi, atau dengan menghubungi sekretariat.",
  },
  {
    category: "Kolaborasi & Dukungan",
    question: "Bagaimana cara bermitra atau berkolaborasi dengan yayasan?",
    answer:
      "Kirimkan profil singkat organisasi/lembaga, gagasan kerja sama, serta rencana waktu dan lokasi melalui email atau WhatsApp sekretariat. Tim akan mengundang diskusi untuk membahas kesesuaian program dan peran masing-masing pihak.",
  },
  {
    category: "Kolaborasi & Dukungan",
    question:
      "Apakah mahasiswa dapat melakukan penelitian, magang, atau KKN?",
    answer:
      "Permohonan dapat diajukan melalui sekretariat dengan menyertakan proposal ringkas, kebutuhan data, dan rencana waktu. Persetujuan bergantung pada kesesuaian topik, jadwal, dan kesiapan tim. Saat ini skema penerimaan peserta magang/penelitian belum menjadi layanan rutin, namun permohonan tetap dapat diajukan.",
  },
  {
    category: "Kolaborasi & Dukungan",
    question: "Apakah yayasan menerima donasi atau bantuan?",
    answer:
      "Yayasan belum membuka kanal donasi publik daring. Dukungan dalam bentuk barang, fasilitasi program, atau kerja sama CSR dapat dikoordinasikan terlebih dahulu melalui sekretariat agar sesuai ketentuan dan pencatatan. Waspadai pihak yang mengatasnamakan yayasan untuk meminta transfer ke rekening pribadi.",
  },
  {
    category: "Informasi & Privasi",
    question: "Bagaimana cara meminta data atau informasi publik?",
    answer:
      "Lihat halaman Informasi Publik untuk mengetahui daftar dokumen yang tersedia beserta statusnya. Permintaan dapat dikirim melalui email resmi dengan mencantumkan nama, kontak, dan rincian informasi yang dibutuhkan.",
  },
  {
    category: "Informasi & Privasi",
    question: "Bagaimana cara menyampaikan pengaduan atau aspirasi?",
    answer:
      "Gunakan kanal yang dijelaskan di halaman Pengaduan & Aspirasi. Sampaikan nama/identitas yang dapat dihubungi, uraian permasalahan, waktu/lokasi kejadian, dan bukti pendukung bila ada. Identitas pelapor tidak dipublikasikan.",
  },
  {
    category: "Informasi & Privasi",
    question:
      "Bagaimana data pribadi yang saya kirim melalui situs dikelola?",
    answer:
      "Data yang Anda kirimkan, misalnya nama dan email pada formulir komentar atau korespondensi, digunakan untuk menanggapi dan memoderasi pesan. Ketentuan lengkapnya tersedia di halaman Kebijakan Privasi. Hindari mengirim data sensitif melalui kolom komentar.",
  },
  {
    category: "Informasi & Privasi",
    question: "Bagaimana memastikan informasi yang saya terima resmi?",
    answer: `Informasi resmi yayasan disampaikan melalui situs innhofarm.org dan kanal kontak yang tercantum di halaman Kontak. Bila ragu, konfirmasi langsung ke sekretariat melalui ${contactInfo.phoneDisplay} atau ${contactInfo.email}.`,
  },
];

export const faqCategories = Array.from(
  new Set(faqItems.map((item) => item.category)),
);

/** Alur penanganan pengaduan / aspirasi. */
export const complaintSteps: InfoStep[] = [
  {
    title: "Catat & terima",
    description:
      "Setiap pengaduan atau aspirasi yang masuk melalui kanal resmi akan dicatat.",
  },
  {
    title: "Verifikasi awal",
    description:
      "Tim memeriksa kelengkapan informasi dan menghubungi pelapor bila perlu klarifikasi.",
  },
  {
    title: "Tindak lanjut",
    description:
      "Pengaduan diteruskan kepada pihak yang berwenang di yayasan untuk ditelaah.",
  },
  {
    title: "Umpan balik",
    description:
      "Pelapor memperoleh informasi tentang perkembangan penanganan melalui kontak yang diberikan.",
  },
];

/** Ruang lingkup pengaduan/aspirasi yang dapat disampaikan. */
export const complaintScope: string[] = [
  "Layanan, kegiatan, atau program yayasan yang dirasa belum sesuai.",
  "Dugaan pelanggaran etika atau penyalahgunaan wewenang oleh pihak yang terkait dengan yayasan.",
  "Masukan dan usulan perbaikan untuk masyarakat atau wilayah sasaran program.",
  "Permintaan informasi yang belum terjawab melalui kanal informasi publik.",
];

export interface KontribusiPreview {
  category: string;
  title: string;
  description: string;
  image: string;
}

/** Pratinjau program yang akan didukung melalui fitur kontribusi (placeholder). */
export const kontribusiPreviews: KontribusiPreview[] = [
  {
    category: "Pertanian",
    title: "Inovasi Pertanian & Pendampingan Petani",
    description:
      "Dukungan untuk pelatihan, uji coba praktik budidaya, dan pendampingan petani di lapangan.",
    image: "/images/kegiatan-diskusi.jpg",
  },
  {
    category: "Pemberdayaan",
    title: "Pemberdayaan Masyarakat Desa",
    description:
      "Penguatan kapasitas kelompok masyarakat melalui edukasi, pelatihan, dan pendampingan usaha.",
    image: "/images/kegiatan-tim.jpg",
  },
  {
    category: "Pangan",
    title: "Ketahanan Pangan & Produk Lokal",
    description:
      "Penguatan produksi pangan lokal, pengelolaan hasil panen, dan pengembangan produk masyarakat.",
    image: "/images/kegiatan-produk.jpg",
  },
];

export interface KontribusiReadinessItem {
  title: string;
  description: string;
}

/** Tahapan penyiapan fitur kontribusi (semua masih placeholder). */
export const kontribusiReadiness: KontribusiReadinessItem[] = [
  {
    title: "Rencana program & kebutuhan dana",
    description:
      "Program yang akan didukung dan rincian kebutuhan sedang difinalisasi bersama pengurus.",
  },
  {
    title: "Sistem kontribusi & verifikasi",
    description:
      "Kanal kontribusi resmi dan mekanisme verifikasinya sedang dikembangkan.",
  },
  {
    title: "Laporan penggunaan dana",
    description:
      "Format laporan berkala disiapkan agar setiap kontribusi dapat dipertanggungjawabkan.",
  },
  {
    title: "Peluncuran publik",
    description:
      "Halaman fitur kontribusi akan diumumkan melalui situs dan kanal resmi yayasan.",
  },
];

/** Keperluan yang dapat dibantu melalui sekretariat (halaman Kontak). */
export const contactPurposes: Array<{ title: string; description: string }> = [
  {
    title: "Kolaborasi program & kemitraan",
    description:
      "Diskusi program bersama, kemitraan lintas sektor, atau dukungan kegiatan.",
  },
  {
    title: "Informasi kegiatan & dokumentasi",
    description:
      "Keterangan kegiatan, bahan publikasi, atau izin penggunaan dokumentasi.",
  },
  {
    title: "Undangan narasumber & kunjungan lapangan",
    description:
      "Permohonan narasumber, kunjungan studi, atau peninjauan lokasi program.",
  },
  {
    title: "Permintaan data & publikasi",
    description:
      "Permohonan data atau klarifikasi informasi publik sesuai ketentuan.",
  },
];
