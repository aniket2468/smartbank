import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-slate-950 text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'transactions' && <div className="p-8">Transactions Page - Coming Soon</div>}
        {activeTab === 'accounts' && <div className="p-8">Accounts Page - Coming Soon</div>}
        {activeTab === 'cards' && <div className="p-8">Cards Page - Coming Soon</div>}
        {activeTab === 'settings' && <div className="p-8">Settings Page - Coming Soon</div>}
      </main>
    </div>
  );
}

export default App;
