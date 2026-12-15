import { Link } from "react-router-dom";

const courses = [
  {
    id: 1,
    title: "Effective Communication",
    description:
      "Meningkatkan komunikasi dan kolaborasi di tempat kerja.",
    duration: "2 jam 30 menit",
    icon: "💬",
    color: "bg-blue-100",
  },
  {
    id: 2,
    title: "Time Management",
    description:
      "Mengelola prioritas dan meningkatkan produktivitas.",
    duration: "1 jam 45 menit",
    icon: "⏰",
    color: "bg-emerald-100",
  },
  {
    id: 3,
    title: "Workplace Safety",
    description:
      "Memahami prosedur keselamatan di lingkungan kerja.",
    duration: "1 jam 30 menit",
    icon: "🦺",
    color: "bg-amber-100",
  },
];

function CourseCard({ course }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      {/* Course Illustration */}
      <div
        className={`flex h-44 items-center justify-center ${course.color}`}
      >
        <span className="text-5xl">
          {course.icon}
        </span>
      </div>

      {/* Course Information */}
      <div className="flex min-h-74 flex-col p-6">

        <span className="mb-5 w-fit rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700">
          Mandatory
        </span>

        <h2 className="text-xl font-bold text-slate-800">
          {course.title}
        </h2>

        <p className="mt-3 leading-relaxed text-slate-600">
          {course.description}
        </p>

        <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
          <span>◷</span>
          <span>{course.duration}</span>
        </div>

        <div className="mt-auto pt-7">
          <Link
            to="/login"
            className="font-semibold text-blue-600 hover:text-blue-800"
          >
            Mulai Belajar →
          </Link>
        </div>

      </div>
    </article>
  );
}

export default function Courses() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-8 md:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-10">

          <p className="mb-3 font-semibold text-blue-600">
            Your Learning Path
          </p>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">

            <div>
              <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
                Required Courses
              </h1>

              <p className="mt-3 text-lg text-slate-600">
                Kursus yang perlu diselesaikan oleh seluruh karyawan.
              </p>
            </div>

            <span className="cursor-pointer whitespace-nowrap font-semibold text-blue-600 hover:text-blue-800">
              Lihat Semua →
            </span>

          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}

        </div>

      </div>

    </main>
  );
}
