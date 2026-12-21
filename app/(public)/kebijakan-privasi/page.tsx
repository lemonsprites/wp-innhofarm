import type { Metadata } from "next";
import { LegalDocument, type LegalSection } from "@/components/legal-document";
import { contactInfo } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Kebijakan Privasi situs Yayasan Mitra Innhofarm Nusantara: informasi yang dikumpulkan, penggunaan cookie, iklan Google AdSense, dan hak pengunjung.";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Kebijakan Privasi",
  description: DESCRIPTION,
  path: "/kebijakan-privasi",
});

const SECTIONS: LegalSection[] = [
  {
    heading: "1. Pendahuluan",
    paragraphs: [
      `Kebijakan Privasi ini menjelaskan bagaimana ${siteConfig.name} ("kami") mengumpulkan, menggunakan, menyimpan, dan melindungi informasi pengunjung situs ${siteConfig.url.replace(/^https?:\/\//, "")} ("Situs"). Dengan mengakses atau menggunakan Situs, Anda dianggap telah membaca dan menyetujui praktik yang dijelaskan dalam kebijakan ini.`,
    ],
  },
  {
    heading: "2. Informasi yang Kami Kumpulkan",
    paragraphs: [
      "Kami dapat mengumpulkan beberapa jenis informasi berikut:",
    ],
    bullets: [
      "Data yang Anda berikan secara langsung: nama dan alamat email saat menulis komentar, menghubungi kami, atau mengirim permintaan informasi.",
      "Isi komentar atau pesan yang Anda kirimkan melalui Situs.",
      "Data teknis otomatis: alamat IP, jenis peramban, sistem operasi, perangkat, halaman perujuk (referrer), halaman yang dikunjungi, dan waktu kunjungan.",
      "Data agregat dari alat analitik untuk memahami statistik kunjungan dan meningkatkan kualitas Situs.",
    ],
  },
  {
    heading: "3. Penggunaan Informasi",
    paragraphs: ["Informasi yang kami kumpulkan digunakan untuk:"],
    bullets: [
      "Menampilkan dan memoderasi komentar pada halaman berita.",
      "Menanggapi pertanyaan, permintaan informasi, atau permohonan kerja sama.",
      "Meningkatkan kualitas konten, navigasi, dan pengalaman pengguna Situs.",
      "Memahami statistik kunjungan secara agregat.",
      "Menayangkan iklan yang relevan melalui mitra periklanan seperti Google AdSense.",
      "Memenuhi kewajiban hukum yang berlaku.",
    ],
  },
  {
    heading: "4. Cookie dan Teknologi Pelacakan",
    paragraphs: [
      "Situs ini menggunakan cookie dan teknologi serupa untuk menjalankan fungsi dasar, memahami cara pengunjung menggunakan Situs, serta menayangkan iklan. Anda dapat mengatur atau menolak cookie melalui pengaturan peramban Anda.",
      "Pihak ketiga, termasuk Google, dapat menempatkan dan membaca cookie, web beacon, atau teknologi serupa pada Situs ini. Google menggunakan cookie, termasuk cookie DART, untuk menayangkan iklan kepada pengunjung berdasarkan kunjungan mereka ke Situs ini dan/atau situs lain di internet.",
      "Anda dapat menonaktifkan iklan yang dipersonalisasi melalui Setelan Iklan Google di https://adssettings.google.com, atau memilih keluar dari sebagian vendor pihak ketiga melalui https://www.aboutads.info. Informasi lebih lanjut tentang cara Google menggunakan data dari situs mitranya tersedia di https://policies.google.com/technologies/ads.",
    ],
    bullets: [
      "Cookie fungsional: mendukung fungsi dasar Situs dan mengingat preferensi sederhana.",
      "Cookie analitik: membantu kami memahami statistik kunjungan secara agregat.",
      "Cookie iklan pihak ketiga: digunakan oleh Google AdSense dan mitra iklan untuk menampilkan iklan yang relevan.",
    ],
  },
  {
    heading: "5. Iklan Pihak Ketiga",
    paragraphs: [
      "Situs dapat menampilkan iklan dari Google AdSense dan mitra periklanan pihak ketiga lainnya. Vendor pihak ketiga dapat menggunakan cookie untuk menayangkan iklan berdasarkan kunjungan Anda ke Situs ini dan/atau situs lain.",
      "Kami tidak memiliki akses atau kendali atas cookie yang digunakan oleh pihak ketiga. Untuk informasi lebih lanjut mengenai praktik privasi mereka, silakan merujuk pada kebijakan privasi masing-masing pihak ketiga.",
    ],
  },
  {
    heading: "6. Berbagi Informasi",
    paragraphs: [
      "Kami tidak menjual, menyewakan, atau memperdagangkan data pribadi Anda. Informasi hanya dapat dibagikan kepada penyedia layanan yang membantu operasional Situs (seperti penyedia hosting, sistem manajemen konten, dan layanan periklanan) atau apabila diwajibkan oleh hukum yang berlaku.",
    ],
  },
  {
    heading: "7. Hak Anda",
    paragraphs: ["Sebagai pengunjung Situs, Anda berhak untuk:"],
    bullets: [
      "Meminta akses, koreksi, atau penghapusan data pribadi yang Anda kirimkan kepada kami.",
      "Menarik persetujuan atas penggunaan data yang sebelumnya Anda berikan.",
      "Mengatur atau menolak cookie melalui pengaturan peramban Anda.",
      "Menghubungi kami terkait pertanyaan atau keberatan atas pemrosesan data pribadi.",
    ],
  },
  {
    heading: "8. Keamanan Data",
    paragraphs: [
      "Kami berupaya menerapkan langkah-langkah keamanan yang wajar untuk melindungi informasi dari akses, perubahan, atau penyalahgunaan yang tidak sah. Namun, tidak ada metode transmisi data melalui internet yang sepenuhnya aman, sehingga kami tidak dapat menjamin keamanan absolut.",
    ],
  },
  {
    heading: "9. Tautan ke Situs Lain",
    paragraphs: [
      "Situs ini dapat memuat tautan ke situs pihak ketiga (misalnya layanan peta, media sosial, atau situs mitra). Kami tidak bertanggung jawab atas konten, kebijakan privasi, atau praktik situs pihak ketiga tersebut. Kami menyarankan Anda membaca kebijakan privasi setiap situs yang Anda kunjungi.",
    ],
  },
  {
    heading: "10. Perubahan Kebijakan Privasi",
    paragraphs: [
      "Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan ditampilkan pada halaman ini beserta tanggal pembaruan terakhir. Kami menyarankan Anda meninjau halaman ini secara berkala.",
    ],
  },
  {
    heading: "11. Hubungi Kami",
    paragraphs: [
      `Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau ingin menggunakan hak Anda terkait data pribadi, silakan hubungi ${siteConfig.name} di ${siteConfig.url.replace(/^https?:\/\//, "")} melalui email ${contactInfo.email} atau telepon/WhatsApp ${contactInfo.phoneDisplay}. Alamat sekretariat: ${contactInfo.addressLines.join(", ")}.`,
    ],
  },
];

export default function KebijakanPrivasiPage() {
  return (
    <LegalDocument
      title="Kebijakan Privasi"
      description={DESCRIPTION}
      path="/kebijakan-privasi"
      updatedAt="21 Desember 2026"
      sections={SECTIONS}
    />
  );
}
