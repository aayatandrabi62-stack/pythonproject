import { Search, Menu } from "lucide-react";

export default function TopBar() {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="px-6 py-3 flex items-center justify-between">

        {/* LEFT — LOGO + NAME */}
        <div className="flex items-center gap-4">
          {/* UNIVERSITY LOGO */}
          <img
            src="/logo.png"
            alt="University Logo"
            className="h-12 w-auto object-contain"
          />

          {/* UNIVERSITY TEXT */}
          <div className="leading-tight">
            <h1 className="text-xl font-bold text-slate-800">
              University of Kashmir
            </h1>
            <p className="text-xs text-slate-500">
              North Campus Delina
            </p>
          </div>
        </div>

        {/* DESKTOP SEARCH BAR */}
        <div className="relative hidden md:block w-72">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search…"
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg 
                       focus:outline-none focus:ring-2 focus:ring-slate-500
                       transition"
          />
        </div>

        {/* MOBILE MENU ICON */}
        <button className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition">
          <Menu size={24} className="text-slate-700" />
        </button>

      </div>
    </nav>
  );
}

