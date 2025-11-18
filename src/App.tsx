import { useState } from 'react';
import { ModuleType } from './types';
import { modules } from './config/modules';
import TopBar from "./components/layout/TopBar";

import Sidebar from './components/Sidebar';
import ModuleView from './components/ModuleView';

function App() {
  const [activeModule, setActiveModule] = useState<ModuleType>('home');

  const currentModule = modules.find((m) => m.id === activeModule)!;

  return (
    <div className="min-h-screen bg-slate-50">

      {/* 🔵 TOP NAVBAR HERE */}
      <TopBar />

      <div className="flex">
        {/* SIDEBAR */}
        <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} />

        {/* MAIN CONTENT */}
        <div className="ml-64 p-8 w-full">
          <ModuleView key={activeModule} module={currentModule} />
        </div>
      </div>
    </div>
  );
}

export default App;
