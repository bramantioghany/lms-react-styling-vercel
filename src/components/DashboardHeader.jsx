export default function DashboardHeader({ onMenuClick, user }) {
  return (
    <header className="mb-8 flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-slate-500">
          Employee Learning Portal
        </p>

        <h1 className="mt-1 text-2xl font-bold text-slate-800">
          Good Morning, {user?.firstName || "Student"}!
        </h1>
      </div>

      <button
        type="button"
        onClick={onMenuClick}
        className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 md:hidden"
        aria-label="Open sidebar"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
    </header>
  );
}
