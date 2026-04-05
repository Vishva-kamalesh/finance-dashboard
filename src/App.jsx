import React, { useState, useEffect } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Analytics from './components/Analytics';
import Settings from './components/Settings';
import TransactionModal from './components/TransactionModal';
import Login from './components/Login';

function AppContent() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [currentHash, setCurrentHash] = useState(window.location.hash || '#dashboard');

  useEffect(() => {
    const handleHashChange = () => setCurrentHash(window.location.hash || '#dashboard');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 transition-colors duration-500`}>
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar Container */}
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} onLogout={() => setIsLoggedIn(false)} />
        
        {/* Main Interface Container */}
        <div className="flex-1 flex flex-col h-full overflow-y-auto font-sans">
          {/* Top Navbar */}
          <Topbar setMobileOpen={setMobileOpen} />
          
          {/* Responsive Content Area */}
          <main className="flex-1 px-4 py-8 md:px-8 max-w-7xl mx-auto w-full space-y-8">
            <div className="animate-fade-in" key={currentHash}>
              {currentHash === '#dashboard' && <Dashboard />}
              {currentHash === '#transactions' && (
                <Transactions 
                  setEditingTx={setEditingTx} 
                  setShowModal={setShowModal} 
                  showToast={showToast}
                />
              )}
              {currentHash === '#reports' && <Analytics />}
              {currentHash === '#settings' && <Settings />}
            </div>
          </main>
        </div>
      </div>

      {showModal && (
        <TransactionModal 
          editingTx={editingTx} 
          onClose={() => { setShowModal(false); setEditingTx(null); }} 
          showToast={showToast} 
        />
      )}

      {/* Global Toast Container */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        {toasts.map((t) => (
          <div key={t.id} className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border transition-all duration-300 transform scale-100 ${t.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}`}>
            <div className={`w-2 h-2 rounded-full ${t.type === 'success' ? 'bg-emerald-400' : 'bg-rose-400'}`} />
            <span className="text-sm font-medium">{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}

export default App;
