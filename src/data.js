// Ubah isi file ini untuk memperbarui web. Tidak perlu menyentuh App.jsx.
export const profile = {
  nama: "Dimas",
  foto: "/foto.png", // taruh foto di public/foto.png lalu isi "/foto.png"
  kampus: "Informatika, Fasilkom UPN “Veteran” Jawa Timur",
  intro:
    "Mahasiswa Informatika yang suka membangun web, mengutak-atik jaringan, dan merapikan kode. Halaman ini berisi tugas dan project yang pernah saya kerjakan.",
  email: "Dimasfathi406@gmail.com", 
  github: "https://github.com/Dimasfr1", 
  linkedin: "", // isi kalau ada
  cv: "/cv-dimas.pdf", // taruh file di folder public lalu isi, mis. "/cv-dimas.pdf"
};

export const skills = [
  ["Web", "PHP, Laravel, JavaScript, React, Tailwind"],
  ["Database", "MySQL"],
  ["Bahasa lain", "Python,Java"],
  ["Jaringan", "MikroTik, GNS3, Winbox, Cisco"],
];

// image: opsional, taruh screenshot di public/projects/ lalu isi "/projects/nama.png"
export const projects = [
  {
    judul: "KeuanganKu",
    jenis: "Project pribadi",
    deskripsi:
      "Aplikasi pencatat keuangan berbasis PWA dan APK Android dengan data tersinkron online. Ada transaksi, transfer antar dompet dan bank, anggaran, target tabungan, statistik, dan laporan.",
    tags: ["PWA", "Android", "Web"],
    link: "http://keuanganku.ct.ws",
    image: "/keuanganku.png",
  },
  {
    judul: "Transportasi Jakarta",
    jenis: "Project web",
    deskripsi:
      "Web informasi transportasi umum Jakarta dengan Laravel. Memuat peta rute dan halte, status live sesuai jam operasi, tiket bergaya boarding pass dengan QR, dan data GTFS TransJakarta, MRT, serta LRT.",
    tags: ["Laravel", "PHP", "GTFS", "Peta"],
    link: "/projects/transportasi-jakarta.png",
    image: "/transportasi-jakarta.png",
  },
  {
    judul: "SIMAKOS",
    jenis: "Project web",
    deskripsi:
      "Sistem informasi manajemen kos-kosan Rungkut, dibuat dari nol dengan PHP dan MySQL. Fitur login multi-role, modul CRUD, tagihan, dan laporan.",
    tags: ["PHP", "MySQL"],
    link: "https://sikosan.free.je/",
    image: "/simakos.png",
  },
];
