
import React, { useState, useEffect } from 'react';
import { 
  Terminal as TerminalIcon, Shield, Activity, Globe, HardDrive, 
  ListChecks, Settings, MessageSquare, Cpu, Wifi, Radio, User
} from 'lucide-react';
import Terminal from './components/Terminal';
import StatsPanel from './components/StatsPanel';
import MatrixBackground from './components/MatrixBackground';
import ScannerOverlay from './components/ScannerOverlay';
import TracerMap from './components/TracerMap';
import OracleAvatar from './components/OracleAvatar';
import FileExplorer from './components/FileExplorer';
import NetworkGrid from './components/NetworkGrid';
import Login from './components/Login';
import WelcomeScreen from './components/WelcomeScreen';
import ChatBot from './components/ChatBot';
import { Mission, ViewType } from './types';

const INITIAL_MISSIONS: Mission[] = [
  { id: '1', title: 'Network Infiltration', description: 'Run a system scan to identify local subnet nodes.', status: 'active' },
  { id: '2', title: 'Firewall Breach', description: 'Bypass the primary ICE layer of the target server.', status: 'locked' },
  { id: '3', title: 'Data Extraction', description: 'Locate and exfiltrate encrypted corporate archives.', status: 'locked' },
  { id: '4', title: 'Identity Erasure', description: 'Clean logs and vanish from the grid.', status: 'locked' }
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isWelcomeComplete, setIsWelcomeComplete] = useState(false);
  const [activeView, setActiveView] = useState<ViewType>('DASHBOARD');
  const [activeOverlay, setActiveOverlay] = useState<'scan' | 'breach' | null>(null);
  const [traceLevel, setTraceLevel] = useState(0);
  const [isLockdown, setIsLockdown] = useState(false);
  const [missions, setMissions] = useState<Mission[]>(INITIAL_MISSIONS);

  useEffect(() => {
    let interval: any;
    if (isAuthenticated && isWelcomeComplete && traceLevel < 100) {
      interval = setInterval(() => {
        setTraceLevel(prev => {
          const next = prev + (activeOverlay ? 0.8 : 0.05);
          if (next >= 100) {
            setIsLockdown(true);
            return 100;
          }
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isAuthenticated, isWelcomeComplete, activeOverlay, traceLevel]);

  const updateMission = (id: string, nextStatus: 'active' | 'completed' | 'locked') => {
    setMissions(prev => {
      const newMissions = [...prev];
      const idx = newMissions.findIndex(m => m.id === id);
      if (idx !== -1) {
        newMissions[idx].status = nextStatus;
        if (nextStatus === 'completed' && idx < newMissions.length - 1) {
          newMissions[idx + 1].status = 'active';
        }
      }
      return newMissions;
    });
  };

  const handleScan = () => {
    setActiveOverlay('scan');
    setTimeout(() => { 
      setActiveOverlay(null);
      if (missions[0].status === 'active') updateMission('1', 'completed'); 
    }, 3000);
  };

  const handleBreach = () => {
    setActiveOverlay('breach');
    setTimeout(() => { 
      setActiveOverlay(null);
      if (missions[1].status === 'active') updateMission('2', 'completed');
    }, 5000);
  };

  if (isLockdown) {
    return (
      <div className="fixed inset-0 bg-red-950 flex flex-col items-center justify-center p-8 z-[100] animate-pulse font-mono">
        <Shield className="w-32 h-32 text-red-500 mb-8" />
        <h1 className="text-6xl font-black text-red-500 mb-4 glow-text text-center">SYSTEM COMPROMISED</h1>
        <p className="text-red-400 mb-8 max-w-xl text-center uppercase tracking-widest">Neural link severed by high-level ICE. Trace confirmed.</p>
        <button onClick={() => window.location.reload()} className="px-8 py-3 bg-red-600 text-white font-bold border-2 border-white hover:bg-white hover:text-red-600 transition-all">Emergency Reboot</button>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeView) {
      case 'DASHBOARD':
        return (
          <div className="flex-1 flex flex-col lg:flex-row gap-4 min-h-0">
            <div className="flex-[2] flex flex-col gap-4">
              <Terminal 
                traceLevel={traceLevel}
                missions={missions}
                onScan={handleScan} 
                onBreach={handleBreach} 
                onDecrypt={() => {}} 
                onExtract={() => {}}
                onLocate={() => {}}
                onViewChange={setActiveView}
              />
            </div>
            <div className="flex-1 lg:max-w-xs flex flex-col gap-4">
              <StatsPanel />
              <TracerMap traceLevel={traceLevel} />
            </div>
          </div>
        );
      case 'NETWORK': return <NetworkGrid />;
      case 'FILES': return <FileExplorer />;
      case 'CHATBOT': return <ChatBot />;
      case 'MISSIONS':
        return (
          <div className="flex-1 bg-[#0d0208] border border-[#00ff41]/20 p-8 rounded-lg animate-in fade-in zoom-in">
             <h2 className="text-xl font-bold uppercase tracking-[0.5em] mb-8 text-[#00ff41] glow-text">Active Operations</h2>
             <div className="space-y-4">
               {missions.map(m => (
                 <div key={m.id} className={`p-6 border transition-all ${m.status === 'locked' ? 'opacity-20' : 'border-[#00ff41]/40 bg-[#00ff41]/5'}`}>
                   <div className="flex items-center justify-between mb-2">
                     <span className="text-lg font-black uppercase">{m.title}</span>
                     <span className={`px-2 py-0.5 text-[10px] font-bold border ${m.status === 'completed' ? 'border-[#00ff41] text-[#00ff41]' : 'border-yellow-500 text-yellow-500'}`}>
                       {m.status.toUpperCase()}
                     </span>
                   </div>
                   <p className="text-sm font-mono opacity-60 italic">{m.description}</p>
                 </div>
               ))}
             </div>
          </div>
        );
      default:
        return (
          <div className="flex-1 flex flex-col items-center justify-center bg-[#0d0208] border border-[#00ff41]/20 rounded-lg">
             <Settings className="w-16 h-16 text-[#00ff41]/20 mb-4 animate-spin-slow" />
             <h2 className="text-xs uppercase tracking-widest text-[#00ff41]/40">Access Restricted</h2>
             <p className="text-[10px] mt-2 font-mono text-[#00ff41]/20">Kernel clearance required</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col lg:flex-row p-4 gap-4 overflow-hidden bg-[#050505]">
      <MatrixBackground />

      {!isAuthenticated && <Login onLoginSuccess={() => setIsAuthenticated(true)} />}
      {isAuthenticated && !isWelcomeComplete && <WelcomeScreen onComplete={() => setIsWelcomeComplete(true)} />}

      {isAuthenticated && isWelcomeComplete && (
        <>
          <aside className="w-full lg:w-72 flex flex-col gap-4 z-40">
            <OracleAvatar traceLevel={traceLevel} isTalking={false} />
            
            <nav className="flex-1 space-y-1">
              <NavItem icon={<TerminalIcon size={18} />} label="Terminal" active={activeView === 'DASHBOARD'} onClick={() => setActiveView('DASHBOARD')} />
              <NavItem icon={<Globe size={18} />} label="Network" active={activeView === 'NETWORK'} onClick={() => setActiveView('NETWORK')} />
              <NavItem icon={<HardDrive size={18} />} label="Archives" active={activeView === 'FILES'} onClick={() => setActiveView('FILES')} />
              <NavItem icon={<MessageSquare size={18} />} label="Oracle" active={activeView === 'CHATBOT'} onClick={() => setActiveView('CHATBOT')} />
              <NavItem icon={<ListChecks size={18} />} label="Missions" active={activeView === 'MISSIONS'} onClick={() => setActiveView('MISSIONS')} />
            </nav>

            <div className="p-4 bg-[#0d0208] border border-[#00ff41]/20 rounded-lg text-[10px] space-y-2">
              <div className="flex justify-between uppercase opacity-40"><span>System</span><span>v4.0.2</span></div>
              <div className="flex justify-between uppercase opacity-40"><span>Uplink</span><span>Stable</span></div>
              <div className="w-full h-1 bg-[#003b00] rounded-full overflow-hidden">
                <div className="h-full bg-[#00ff41]" style={{ width: `${100 - traceLevel}%` }}></div>
              </div>
            </div>
          </aside>

          <main className="flex-1 flex flex-col gap-4 overflow-hidden relative">
            {renderContent()}
          </main>

          {activeOverlay && <ScannerOverlay type={activeOverlay} onClose={() => setActiveOverlay(null)} />}
        </>
      )}
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-all ${active ? 'bg-[#00ff41]/10 text-[#00ff41] border border-[#00ff41]/30 shadow-[0_0_10px_rgba(0,255,65,0.1)]' : 'text-[#00ff41]/40 hover:text-[#00ff41] hover:bg-[#00ff41]/5'}`}>
    {icon}
    <span className="text-xs font-bold tracking-widest uppercase">{label}</span>
  </button>
);

export default App;
