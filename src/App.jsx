import { profile, skills, projects } from "./data";

const nav = [["Tentang", "#tentang"], ["Skill", "#skill"], ["Project", "#project"], ["Tugas", "#tugas"]];
const warna = [
  ["#c9d6ff", "#7c5cff"], ["#ffd3ec", "#e24bb5"], ["#cdf3ea", "#1b9c85"],
  ["#ffe2c9", "#f07c3b"], ["#dbe3ff", "#2f5bff"], ["#f1d6ff", "#a24bd9"],
];

const Logo = ({ light }) => (
  <span className={`inline-grid place-items-center w-8 h-8 rounded-full font-extrabold text-sm ${light ? "bg-white text-brand" : "bg-brand text-white"}`}>
    {profile.nama[0]}
  </span>
);

const Social = ({ className = "" }) => {
  const items = [["GH", profile.github], ["in", profile.linkedin], ["@", `mailto:${profile.email}`]].filter(([, h]) => h);
  return (
    <div className={`flex gap-2 ${className}`}>
      {items.map(([t, h]) => (
        <a key={t} href={h} target="_blank" rel="noreferrer" className="w-7 h-7 rounded-full bg-[#b9c0e6] text-white text-[10px] font-bold grid place-items-center hover:bg-brand">{t}</a>
      ))}
    </div>
  );
};

const Nav = () => (
  <header className="max-w-[1200px] mx-auto flex items-center justify-between px-6 md:px-16 py-6">
    <a href="#"><Logo /></a>
    <nav className="flex items-center gap-4 md:gap-8 text-[11px] font-medium">
      {nav.map(([t, h]) => <a key={h} href={h} className="hidden sm:block hover:text-brand">{t}</a>)}
      <a href="#kontak" className="btn btn-blue !py-2">Hubungi saya</a>
    </nav>
  </header>
);

const HeroArt = () => (
  <div className="relative w-full max-w-[400px] aspect-square mx-auto">
    <div className="absolute inset-[8%] rounded-full" style={{ background: "repeating-radial-gradient(circle at 30% 30%, #4f8bff 0 14px, #2f5bff 14px 30px, #3a6df0 30px 44px)" }} />
    <div className="absolute w-[22%] aspect-square rounded-full left-0 top-[42%]" style={{ background: "radial-gradient(circle at 30% 30%, #ffd0f0, #e24bb5 70%)" }} />
    <div className="absolute w-[16%] aspect-square rounded-full right-0 bottom-[14%]" style={{ background: "radial-gradient(circle at 30% 30%, #ffd0f0, #c04bd9 70%)" }} />
    <div className="absolute right-[2%] top-[4%] w-[30%] aspect-square bg-white/40 border border-white/70 rounded-lg grid place-items-center text-3xl font-extrabold text-[#e24bb5]">Aa</div>
    <div className="absolute left-[12%] top-[30%] w-[62%] rounded-2xl bg-white shadow-[0_20px_40px_rgba(30,50,140,.25)] p-4 font-mono text-[11px] leading-5">
      <div className="flex gap-1.5 mb-2">{["#ff6b6b", "#ffc46b", "#5fd38d"].map((c) => <i key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />)}</div>
      <p><span className="text-[#e24bb5]">const</span> dev = {"{"}</p>
      <p className="pl-3">nama: <span className="text-brand">"{profile.nama}"</span>,</p>
      <p className="pl-3">kuliah: <span className="text-brand">"Informatika"</span></p>
      <p>{"}"}</p>
    </div>
  </div>
);

const Hero = () => (
  <section className="max-w-[1200px] mx-auto px-6 md:px-16 pt-6 pb-16 grid md:grid-cols-2 gap-10 items-center">
    <div>
      <p className="text-[11px] font-bold tracking-wide text-brand uppercase">Halo, saya {profile.nama}</p>
      <h1 className="mt-4 text-5xl md:text-7xl font-extrabold leading-none">Project<span className="text-brand">.</span></h1>
      <p className="text-3xl md:text-4xl font-medium mt-1">Mahasiswa Informatika.</p>
      <p className="mt-5 text-xs text-soft max-w-[18rem] leading-relaxed">{profile.intro}</p>
      <Social className="mt-6" />
    </div>
    <HeroArt />
  </section>
);

const About = () => (
  <section id="tentang" className="max-w-[1200px] mx-auto px-6 md:px-16 py-16 grid md:grid-cols-2 gap-10 items-center scroll-mt-4">
    <div className="relative w-64 h-72 mx-auto">
      <div className="absolute -inset-6 rounded-full blur-2xl opacity-80" style={{ background: "radial-gradient(circle at 30% 30%, #ff9f80, transparent 55%), radial-gradient(circle at 70% 40%, #d65bff, transparent 55%), radial-gradient(circle at 50% 90%, #6f7bff, transparent 55%)" }} />
      {profile.foto ? (
        <img src={profile.foto} alt={profile.nama} className="relative w-full h-full object-cover object-top rounded-b-[6rem]" />
      ) : (
        <div className="relative w-full h-full rounded-[3rem] bg-white/70 grid place-items-center text-8xl font-extrabold text-brand">{profile.nama[0]}</div>
      )}
    </div>
    <div>
      <h2 className="text-2xl font-bold">Tentang saya.</h2>
      <p className="mt-3 text-xs text-soft leading-relaxed max-w-sm">
        Halo, saya {profile.nama}, mahasiswa {profile.kampus}. Saya suka membuat aplikasi web, mengatur jaringan, dan merapikan kode.
      </p>
      <div className="mt-5 flex gap-3">
        <a href="#project" className="btn btn-blue">Lihat project</a>
        <a href="#kontak" className="btn btn-mint">Hubungi saya</a>
      </div>
      <Social className="mt-5" />
    </div>
  </section>
);

const Skills = () => (
  <section id="skill" className="max-w-[1200px] mx-auto px-6 md:px-16 py-12 grid md:grid-cols-2 gap-10 items-center scroll-mt-4">
    <div>
      <h2 className="text-3xl font-bold leading-tight">Teknologi yang saya pakai sehari-hari.</h2>
      <p className="mt-4 text-xs text-soft leading-relaxed max-w-sm">Dari web, database, sampai jaringan. Semuanya saya pelajari lewat tugas dan project yang ada di halaman ini.</p>
      <a href="#project" className="btn btn-blue mt-6">Lihat hasilnya</a>
    </div>
    <div className="rounded-[2rem] border-[10px] border-[#e2e6f5] bg-[#2b2f45] p-5 font-mono text-[11px] text-[#c9cff0] leading-6 shadow-xl overflow-x-auto">
      <div className="flex gap-1.5 mb-3">{["#ff6b6b", "#ffc46b", "#5fd38d"].map((c) => <i key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />)}</div>
      <p><span className="text-[#ff8bd5]">skill</span> = {"{"}</p>
      {skills.map(([k, v]) => (
        <p key={k} className="pl-4 whitespace-nowrap"><span className="text-[#7fd6ff]">{k.toLowerCase()}</span>: <span className="text-[#ffd479]">"{v}"</span>,</p>
      ))}
      <p>{"}"}</p>
    </div>
  </section>
);

const Thumb = ({ p, i, className }) => {
  const [bg, fg] = warna[i % warna.length];
  return p.image ? (
    <img src={p.image} alt={p.judul} className={`object-cover ${className}`} />
  ) : (
    <div className={`grid place-items-center ${className}`} style={{ background: bg + "99" }}>
      <span className="w-20 h-20 rounded-3xl grid place-items-center text-2xl font-extrabold text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${fg}, ${fg}cc)` }}>
        {p.judul.split(" ").map((w) => w[0]).join("").slice(0, 2)}
      </span>
    </div>
  );
};

const Detail = ({ p }) => p.link && (
  <a href={p.link} target="_blank" rel="noreferrer" className="btn btn-blue mt-4 !py-2 !px-4 !text-[11px]">Buka</a>
);

const Latest = () => (
  <section id="project" className="max-w-[1200px] mx-auto px-6 md:px-16 py-12 scroll-mt-4">
    <h2 className="text-2xl font-bold mb-8">Project Terbaru</h2>
    <div className="space-y-8">
      {projects.slice(0, 3).map((p, i) => (
        <article key={p.judul} className="card p-5 md:p-6 grid md:grid-cols-[14rem_1fr] gap-6 items-center">
          <Thumb p={p} i={i} className="h-44 rounded-2xl" />
          <div>
            <p className="text-[10px] font-bold text-brand">{p.jenis}</p>
            <h3 className="text-lg font-bold mt-1">{p.judul}</h3>
            <p className="mt-2 text-xs text-soft leading-relaxed">{p.deskripsi}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-[#eef2ff] text-brand font-medium">{t}</span>)}</div>
            <Detail p={p} />
          </div>
        </article>
      ))}
    </div>
  </section>
);

const Others = () => (
  <section id="tugas" className="max-w-[1200px] mx-auto px-6 md:px-16 py-12 scroll-mt-4">
    <h2 className="text-2xl font-bold mb-8">Tugas Kuliah</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {projects.slice(3).map((p, i) => (
        <article key={p.judul} className="card overflow-hidden flex flex-col">
          <Thumb p={p} i={i + 3} className="h-32" />
          <div className="p-5 flex-1 flex flex-col">
            <h3 className="text-sm font-bold">{p.judul}</h3>
            <p className="text-[10px] font-bold text-brand mt-0.5">{p.jenis}</p>
            <p className="mt-2 text-[11px] text-soft leading-relaxed flex-1">{p.deskripsi}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-[#eef2ff] text-brand font-medium">{t}</span>)}</div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

const Cta = () => (
  <section id="kontak" className="cta-bg px-6 py-24 text-center scroll-mt-4">
    <h2 className="text-2xl md:text-3xl font-bold text-[#3b3f9e] max-w-md mx-auto leading-snug">Tertarik berkolaborasi bersama?</h2>
    <a href={`mailto:${profile.email}`} className="btn btn-blue mt-6">Ayo ngobrol →</a>
    <p className="mt-4 text-xs text-soft">{profile.email}</p>
  </section>
);

const Footer = () => (
  <footer className="bg-brand text-white">
    <div className="max-w-[1200px] mx-auto px-6 md:px-16 py-6 flex items-center justify-between text-[11px]">
      <span>© {new Date().getFullYear()} {profile.nama}. Semua hak dilindungi.</span>
      <Logo light />
      <span className="hidden sm:block">Informatika UPNVJT</span>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="bg-page">
      <div className="hero-bg">
        <Nav />
        <Hero />
      </div>
      <main>
        <About />
        <Skills />
        <Latest />
        <Others />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
