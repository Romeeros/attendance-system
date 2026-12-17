import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur print:hidden">
      <nav
        className="mx-auto flex min-h-[4.75rem] max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8"
        aria-label="Navigasi utama"
      >
        <Link href="/" className="flex min-w-0 items-center gap-3 text-slate-900">
          <Image
            src="/svara.png"
            alt="SVARA"
            width={42}
            height={42}
            priority
            className="h-10 w-10 shrink-0 object-contain"
          />
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-wide sm:text-base">
              SVARA INNOVATION
            </span>
            <span className="hidden text-xs text-slate-500 sm:block">
              Smart Attendance System
            </span>
          </span>
        </Link>

        <Link
          href="/login"
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-800 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          Login
          <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </header>
  );
}
