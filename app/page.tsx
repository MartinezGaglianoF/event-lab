import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-2">Welcome to EventLab</h1>
      <p className="text-slate-600 mb-8">
        A tiny product-analytics playground. Fire mock events on the{" "}
        <strong>Track Events</strong> page, then watch them show up on the{" "}
        <strong>Dashboard</strong>.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <Link
          href="/track"
          className="block p-6 rounded-lg border border-slate-200 bg-white hover:border-blue-500 hover:shadow-sm transition"
        >
          <h2 className="font-semibold mb-1">Track Events →</h2>
          <p className="text-sm text-slate-600">
            Click buttons that simulate user actions. Each click fires a typed
            event.
          </p>
        </Link>
        <Link
          href="/dashboard"
          className="block p-6 rounded-lg border border-slate-200 bg-white hover:border-blue-500 hover:shadow-sm transition"
        >
          <h2 className="font-semibold mb-1">Dashboard →</h2>
          <p className="text-sm text-slate-600">
            See metric cards and charts computed from the events you fired.
          </p>
        </Link>
      </div>

      <div className="mt-10 p-4 rounded-lg bg-blue-50 border border-blue-200 text-sm text-slate-700">
        <strong>Workshop tip:</strong> open <code>app/track/page.tsx</code> and{" "}
        <code>lib/events.ts</code> in VS Code first. That&apos;s where most
        changes will happen.
      </div>
    </div>
  );
}
