// src/App.jsx
import React, { useState } from 'react';
import EventList from './components/EventList.jsx';
import EventWizard from './components/EventWizard.jsx';
import AiAssistant from './components/AiAssistant.jsx';

function App() {
  const [showWizard, setShowWizard] = useState(false);

  return (
    <div className="bg-slate-100 min-h-screen">
      <header className="bg-white shadow-sm p-4">
        <h1 className="text-xl font-bold text-slate-800">
          QMS Event Management
        </h1>
      </header>

      <main className="p-8">
        {showWizard ? (
          <EventWizard onBackClick={() => setShowWizard(false)} />
        ) : (
          // This grid layout creates the two columns.
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <EventList onNewEventClick={() => setShowWizard(true)} />
            </div>
            <div className="h-[70vh]">
              <AiAssistant />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;