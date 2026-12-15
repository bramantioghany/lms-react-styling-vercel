import CourseCard from "./CourseCard";

export default function CourseList({
  title,
  subtitle,
  courses,
}) {
  return (
    <section
      id="courses"
      className="mx-auto max-w-6xl px-6 py-16"
    >
      <h2 className="text-3xl font-bold text-brand-900">
        {title}
      </h2>

      <p className="mt-1 text-slate-600">
        {subtitle}
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            {...course}
          />
        ))}
      </div>
    </section>
  );
}
