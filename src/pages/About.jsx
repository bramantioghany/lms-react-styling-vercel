import { Link } from "react-router-dom";

const benefits = [
  {
    id: 1,
    icon: "📚",
    title: "Pembelajaran Terstruktur",
    description:
      "Materi pelatihan tersusun berdasarkan kursus dan modul.",
  },
  {
    id: 2,
    icon: "📈",
    title: "Pantau Progressmu",
    description:
      "Pantau penyelesaian materi dan tugas pembelajaran.",
  },
  {
    id: 3,
    icon: "🎯",
    title: "Professional Development",
    description:
      "Bangun kompetensi yang mendukung pertumbuhan karier dan kebutuhan perusahaan.",
    fullWidth: true,
  },
];

function BenefitCard({ benefit }) {
  return (
    <article
      className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${
        benefit.fullWidth ? "sm:col-span-2" : ""
      }`}
    >
      <div className="text-3xl" aria-hidden="true">
        {benefit.icon}
      </div>

      <h3 className="mt-4 text-lg font-bold text-slate-800">
        {benefit.title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-600">
        {benefit.description}
      </p>
    </article>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-16 md:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2">

        {/* Informasi tentang SkillHub */}
        <div>
          <p className="font-semibold uppercase tracking-widest text-brand-600">
            About SkillHub
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Learning Today, Leading Tomorrow
          </h1>

          <p className="mt-5 leading-7 text-slate-600">
            SkillHub adalah platform corporate training yang membantu
            karyawan mengembangkan keterampilan profesional melalui
            materi pembelajaran, tugas, dan program pelatihan terstruktur.
          </p>

          <p className="mt-4 leading-7 text-slate-600">
            Dengan satu platform, karyawan dapat mengakses kursus wajib,
            memantau progres belajar, dan menyelesaikan pelatihan sesuai
            kebutuhan perusahaan.
          </p>

          <Link
            to="/login"
            className="mt-6 inline-block rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white transition hover:bg-brand-700"
          >
            Explore Learning →
          </Link>
        </div>

        {/* Tiga manfaat utama */}
        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <BenefitCard
              key={benefit.id}
              benefit={benefit}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
