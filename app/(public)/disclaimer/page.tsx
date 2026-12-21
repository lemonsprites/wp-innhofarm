import type { Metadata } from "next";
import { LegalDocument, type LegalSection } from "@/components/legal-document";
import { contactInfo } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { buildArchiveMetadata } from "@/lib/wp/seo";

const DESCRIPTION =
  "Disclaimer situs Yayasan Mitra Innhofarm Nusantara: batasan informasi, konten pihak ketiga, iklan Google AdSense, hak kekayaan intelektual, dan tanggung jawab.";

export const metadata: Metadata = buildArchiveMetadata({
  title: "Disclaimer",
  description: DESCRIPTION,
  path: "/disclaimer",
});

const SECTIONS: LegalSection[] = [
  {
    heading: "1. Informasi Umum",
    paragraphs: [
      `Seluruh informasi yang diterbitkan di ${siteConfig.url.replace(/^https?:\/\//, "")} oleh ${siteConfig.name} disediakan untuk tujuan informasi, edukasi, dan dokumentasi kegiatan. Konten Situs disajikan dengan itikad baik dan sebaik mungkin, namun tanpa jaminan apa pun, baik tersurat maupun tersirat, mengenai keakuratan, kelengkapan, atau kesesuaiannya untuk tujuan tertentu.`,
    ],
  },
  {
    heading: "2. Akurasi dan Kelengkapan Informasi",
    paragraphs: [
      "Kami berupaya menyajikan informasi yang akurat dan terkini. Namun, informasi dapat berubah sewaktu-waktu tanpa pemberitahuan terlebih dahulu, dan kami tidak menjamin bahwa seluruh konten bebas dari kesalahan, kekeliruan, atau keterlambatan pembaruan. Keputusan apa pun yang Anda ambil berdasarkan informasi di Situs ini sepenuhnya menjadi tanggung jawab Anda.",
    ],
  },
  {
    heading: "3. Bukan Nasihat Profesional",
    paragraphs: [
      "Informasi mengenai pertanian, program yayasan, pemberdayaan masyarakat, ketahanan pangan, legalitas, atau topik lainnya di Situs ini bersifat umum dan tidak dimaksudkan sebagai nasihat profesional (termasuk nasihat hukum, keuangan, atau teknis budidaya) yang menggantikan konsultasi dengan tenaga ahli yang sesuai.",
    ],
  },
  {
    heading: "4. Konten Pihak Ketiga dan Tautan Eksternal",
    paragraphs: [
      "Situs ini dapat memuat tautan ke situs, layanan, atau sumber daya pihak ketiga (antara lain layanan peta, media sosial, dan situs mitra). Tautan tersebut disediakan untuk kemudahan pengunjung. Kami tidak mengendalikan dan tidak bertanggung jawab atas konten, kebijakan, atau praktik situs pihak ketiga. Keberadaan tautan tidak berarti kami mendukung atau menjamin isi situs tersebut.",
    ],
  },
  {
    heading: "5. Iklan dan Sponsor",
    paragraphs: [
      "Situs ini dapat menampilkan iklan dari Google AdSense dan jaringan periklanan pihak ketiga lainnya. Iklan tersebut dikelola dan ditayangkan oleh pihak ketiga di luar kendali kami. Kami tidak bertanggung jawab atas isi iklan, produk, layanan, atau transaksi yang terjadi antara Anda dan pengiklan.",
      "Penayangan iklan di Situs ini bukan merupakan rekomendasi, dukungan, atau afiliasi dari Yayasan Mitra Innhofarm Nusantara terhadap produk maupun layanan yang diiklankan. Segala keputusan untuk membeli atau menggunakan produk/jasa yang diiklankan sepenuhnya menjadi tanggung jawab Anda.",
    ],
  },
  {
    heading: "6. Hak Kekayaan Intelektual",
    paragraphs: [
      `Teks, foto, video, logo, dan materi lain di Situs ini dilindungi hak kekayaan intelektual yang dimiliki oleh ${siteConfig.name} atau pihak-pihak yang memberikannya kepada kami. Anda dapat mengutip sebagian konten untuk keperluan nonkomersial dengan menyertakan atribusi dan tautan ke sumber aslinya. Penggunaan komersial, penggandaan, atau publikasi ulang tanpa izin tertulis terlebih dahulu tidak diperbolehkan.`,
    ],
  },
  {
    heading: "7. Batasan Tanggung Jawab",
    paragraphs: [
      `${siteConfig.name} tidak bertanggung jawab atas kerugian langsung maupun tidak langsung, termasuk kerugian finansial, kehilangan data, atau kerusakan lain yang timbul dari penggunaan atau ketidakmampuan menggunakan Situs ini, termasuk akibat tindakan berdasarkan informasi yang tersedia di Situs.`,
    ],
  },
  {
    heading: "8. Perubahan Disclaimer",
    paragraphs: [
      "Kami dapat memperbarui Disclaimer ini sewaktu-waktu tanpa pemberitahuan sebelumnya. Perubahan berlaku sejak dipublikasikan pada halaman ini. Kami menyarankan Anda meninjau halaman ini secara berkala.",
    ],
  },
  {
    heading: "9. Hubungi Kami",
    paragraphs: [
      `Jika Anda memiliki pertanyaan mengenai Disclaimer ini, silakan hubungi ${siteConfig.name} melalui email ${contactInfo.email} atau telepon/WhatsApp ${contactInfo.phoneDisplay}. Alamat sekretariat: ${contactInfo.addressLines.join(", ")}.`,
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <LegalDocument
      title="Disclaimer"
      description={DESCRIPTION}
      path="/disclaimer"
      updatedAt="21 Desember 2026"
      sections={SECTIONS}
    />
  );
}
