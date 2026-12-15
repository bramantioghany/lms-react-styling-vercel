import assignments from "../data/assignments";

export default function Assignments() {
  return (
    <main className="flex-1 bg-slate-50 p-6 md:p-8">
      <div className="mb-8">
        <p className="text-sm text-slate-500">
          Employee Learning Portal
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-800">
          My Assignments
        </h1>

        <p className="mt-2 text-slate-500">
          Track and manage your learning assignments.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {assignments.map((assignment) => (
          <article
            key={assignment.id}
            className="rounded-xl border bg-white p-5 shadow-sm"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-slate-500">
                {assignment.course}
              </span>

              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                {assignment.status}
              </span>
            </div>

            <h2 className="text-lg font-bold text-slate-800">
              {assignment.title}
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              Due Date: {assignment.dueDate}
            </p>

            {assignment.score !== null && (
              <p className="mt-2 font-semibold text-green-600">
                Score: {assignment.score}/100
              </p>
            )}

            <button className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
              View Details
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}