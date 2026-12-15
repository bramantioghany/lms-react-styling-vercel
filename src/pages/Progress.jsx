import courses from "../data/courses";

export default function Progress() {
  const totalLessons = courses.reduce(
    (total, course) => total + course.total,
    0
  );

  const completedLessons = courses.reduce(
    (total, course) => total + course.completed,
    0
  );

  const overallProgress = Math.round(
    (completedLessons / totalLessons) * 100
  );

  return (
    <main className="flex-1 bg-slate-50 p-6 md:p-8">
      <div className="mb-8">
        <p className="text-sm text-slate-500">
          Employee Learning Portal
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-800">
          My Learning Progress
        </h1>

        <p className="mt-2 text-slate-500">
          Monitor your learning achievements and development.
        </p>
      </div>

      {/* Overall Progress */}
      <section className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Overall Progress
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Your total learning completion
            </p>
          </div>

          <span className="text-3xl font-bold text-blue-600">
            {overallProgress}%
          </span>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        <p className="mt-3 text-sm text-slate-500">
          {completedLessons} of {totalLessons} lessons completed
        </p>
      </section>

      {/* Course Progress */}
      <section>
        <h2 className="mb-4 text-xl font-bold text-slate-800">
          Course Progress
        </h2>

        <div className="space-y-4">
          {courses.map((course) => {
            const percentage = Math.round(
              (course.completed / course.total) * 100
            );

            return (
              <article
                key={course.id}
                className="rounded-xl border bg-white p-5 shadow-sm"
              >
                <div className="flex justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-slate-800">
                      {course.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Instructor: {course.instructor}
                    </p>
                  </div>

                  <span className="font-semibold text-blue-600">
                    {percentage}%
                  </span>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <p className="mt-2 text-sm text-slate-500">
                  {course.completed} of {course.total} lessons completed
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}