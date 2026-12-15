import Button from "./Button";

export default function CourseCard({
  icon,
  title,
  description,
  duration,
  badge,
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-3xl">{icon}</span>

        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">
          {badge}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-brand-900">
        {title}
      </h3>

      <p className="mt-1 text-sm text-slate-600">
        {description}
      </p>

      <p className="mt-3 text-sm text-slate-500">
        ⏱ {duration}
      </p>

      <Button
        href="/courses"
        variant="ghost"
        className="mt-4 px-0"
      >
        Mulai Belajar →
      </Button>
    </article>
  );
}