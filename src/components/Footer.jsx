export default function Footer({
  brand,
  tagline,
}) {
  return (
    <footer
      id="contact"
      className="bg-brand-900 text-white"
    >
      <div className="mx-auto max-w-6xl px-6 py-10">
        <p className="text-lg font-bold">
          {brand}
        </p>

        <p className="mt-1 text-sm text-slate-300">
          {tagline}
        </p>

        <p className="mt-6 text-xs text-slate-400">
          © 2026 {brand}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
