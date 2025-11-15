import { useState } from 'react';
import { ModuleType } from './types';
import { modules } from './config/modules';
import Sidebar from './components/Sidebar';
import ModuleView from './components/ModuleView';

function App() {
  const [activeModule, setActiveModule] = useState<ModuleType>('departments');

  const currentModule = modules.find((m) => m.id === activeModule)!;

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} />
      <div className="ml-64 p-8">
        <ModuleView key={activeModule} module={currentModule} />
      </div>
    </div>
  );
}

export default App;
