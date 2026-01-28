import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ContractList from './components/ContractList';
import NewApplication from './components/NewApplication';
import ApprovalDetail from './components/ApprovalDetail';
import { ViewState } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard />;
      case ViewState.LIST:
        return <ContractList />;
      case ViewState.NEW_APPLICATION:
        return <NewApplication />;
      case ViewState.APPROVAL_DETAIL:
        return <ApprovalDetail />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f5f6f8] text-slate-900 font-sans">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="flex-1 h-screen overflow-y-auto overflow-x-hidden relative scroll-smooth">
        {/* Top Header / Search Bar area could go here if needed globally */}
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-3 flex justify-between items-center lg:hidden">
             <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">contract</span>
                <span className="font-bold text-slate-900">企业合同管理</span>
             </div>
             <button className="text-slate-600"><span className="material-symbols-outlined">menu</span></button>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}

export default App;