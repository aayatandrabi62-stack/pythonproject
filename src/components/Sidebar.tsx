import { ModuleType } from "../types";
import { modules } from "../config/modules";
import { Home, Layers } from "lucide-react";

interface SidebarProps {
  activeModule: ModuleType;
  onModuleChange: (module: ModuleType) => void;
}

export default function Sidebar({ activeModule, onModuleChange }: SidebarProps) {
  return (
    <div className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 overflow-y-auto shadow-2xl border-r border-slate-800">
      {/* Branding */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg flex items-center justify-center shadow-lg">
          <span className="font-bold text-lg">NC</span>
        </div>
        <div>
          <h1 className="text-xl font-bold leading-tight">University DB</h1>
          <p className="text-xs text-slate-400">North Campus</p>
        </div>
      </div>

      <div className="px-4">
        {/* Home Section */}
        <p className="text-slate-500 text-xs font-semibold uppercase mb-2 px-2 tracking-wide">
          Dashboard
        </p>

        <button
          onClick={() => onModuleChange("home")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all mb-4
            ${
              activeModule === "home"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
        >
          <Home className="w-5 h-5" />
          <span className="font-medium">Home</span>
        </button>

        {/* Modules Section */}
        <p className="text-slate-500 text-xs font-semibold uppercase mb-2 px-2 tracking-wide">
          Modules
        </p>

        <nav>
          <ul className="space-y-2">
            {modules.map((module) => (
              <li key={module.id}>
                <button
                  onClick={() => onModuleChange(module.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg 
                  transition-all duration-200
                  ${
                    activeModule === module.id
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Layers className="w-5 h-5" />
                  <span className="font-medium">{module.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 w-full px-6">
        <p className="text-xs text-slate-500 text-center">
          © 2025 University DB
        </p>
      </div>
    </div>
  );
}
