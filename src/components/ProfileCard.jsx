export default function ProfileCard({ user }) {
  return (
    <section
      id="profile"
      className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <img
          src={
            user?.image ||
            "https://placehold.co/100x100?text=User"
          }
          alt="Profile"
          className="h-20 w-20 rounded-full object-cover"
        />

        <div className="text-center sm:text-left">
          <h2 className="text-xl font-bold text-slate-800">
            {user?.firstName || "Student"}{" "}
            {user?.lastName || ""}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Marketing Department
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Employee ID: EMP00123
          </p>
        </div>
      </div>
    </section>
  );
}
