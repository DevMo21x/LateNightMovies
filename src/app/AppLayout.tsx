import { Link, NavLink, Outlet } from "react-router-dom";

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  [
    "rounded-full border px-4 py-2 text-sm font-semibold tracking-[0.2em] uppercase transition",
    isActive
      ? "border-amber-300/50 bg-amber-300/12 text-amber-100"
      : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white",
  ].join(" ");

export function AppLayout() {
  return (
    <div className="app-shell">
      <div className="hero-grid pointer-events-none fixed inset-0 z-0 opacity-30" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="surface-card sticky top-3 z-20 rounded-[1.75rem] px-4 py-3 sm:top-4 sm:rounded-full sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link to="/" className="flex min-w-0 items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-amber-200/30 bg-amber-300/12 text-amber-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] sm:h-11 sm:w-11">
                <span className="pl-[0.18em] text-[0.72rem] leading-none font-extrabold tracking-[0.18em]">
                  LNM
                </span>
              </div>
              <div className="flex min-h-10 min-w-0 items-center sm:min-h-11">
                <p className="font-display text-2xl leading-none text-white sm:text-3xl">
                  Late Night Movies
                </p>
              </div>
            </Link>

            <nav className="flex items-center gap-2 self-start sm:self-auto">
              <NavLink to="/" end className={navLinkClassName}>
                Movies
              </NavLink>
            </nav>
          </div>
        </header>

        <main className="flex-1 py-8 sm:py-10">
          <Outlet />
        </main>

        <footer className="border-t border-white/10 px-2 py-6 text-sm text-slate-400">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-6">
              Public movie catalog and critic reviews built with React, Vite,
              and Tailwind CSS.
            </p>
            <p className="text-sm leading-6">
              Designed for a clean, responsive movie-going experience.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
