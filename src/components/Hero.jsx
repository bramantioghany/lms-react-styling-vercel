import Button from "./Button";
import heroImage from "../../assets/images/hero-learning.webp";

export default function Hero({
  label,
  title,
  description,
  image,
}) {
  return (
    <section id="hero" className="bg-brand-50">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2">

        {/* Hero Content */}
        <div>
          <p className="mb-2 text-sm font-semibold uppercase text-brand-600">
            {label}
          </p>

          <h1 className="text-4xl font-bold text-brand-900 md:text-5xl">
            {title}
          </h1>

          <p className="mt-4 text-slate-600">
            {description}
          </p>

          {/* Hero Buttons */}
          <div className="mt-8 flex gap-3">
            <Button href="#courses">
              Mulai Sekarang
            </Button>

            <Button
              href="#courses"
              variant="outline"
            >
              Lihat Kursus
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <img
          src={heroImage}
          alt="Karyawan mengikuti pelatihan"
          width="600"
          height="400"
          fetchPriority="high"
          decoding="async"
        />

      </div>
    </section>
  );
}