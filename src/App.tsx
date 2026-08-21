import React, { useState } from 'react';
import { ActiveTab, ScanItem } from './types';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { TextAnalyzerPage } from './pages/TextAnalyzerPage';
import { UrlAnalyzerPage } from './pages/UrlAnalyzerPage';
import { ScreenshotAnalyzerPage } from './pages/ScreenshotAnalyzerPage';
import { DashboardPage } from './pages/DashboardPage';
import { HistoryPage } from './pages/HistoryPage';
import { EducationPage } from './pages/EducationPage';
import { AdminPage } from './pages/AdminPage';
import { AuthModal } from './components/AuthModal';
import { ExtensionModal } from './components/ExtensionModal';
import { ScanDetailModal } from './components/ScanDetailModal';

function MainApp() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [extensionModalOpen, setExtensionModalOpen] = useState(false);
  const [selectedScanDetail, setSelectedScanDetail] = useState<ScanItem | null>(null);

  // Prefill state when selecting a sample from home page
  const [prefillSample, setPrefillSample] = useState<{ text: string; type: string } | null>(null);

  const handleSelectSample = (text: string, type: string) => {
    setPrefillSample({ text, type });
    setActiveTab('analyze-text');
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return (
          <LandingPage
            setActiveTab={setActiveTab}
            onSelectSample={handleSelectSample}
          />
        );
      case 'analyze-text':
        return (
          <TextAnalyzerPage
            initialText={prefillSample?.text || ''}
            initialType={prefillSample?.type || 'SMS'}
          />
        );
      case 'check-url':
        return <UrlAnalyzerPage />;
      case 'screenshot':
        return <ScreenshotAnalyzerPage />;
      case 'dashboard':
        return (
          <DashboardPage
            setActiveTab={setActiveTab}
            onViewScanDetail={(scan) => setSelectedScanDetail(scan)}
          />
        );
      case 'history':
        return (
          <HistoryPage
            onViewScanDetail={(scan) => setSelectedScanDetail(scan)}
          />
        );
      case 'learn':
        return <EducationPage />;
      case 'admin':
      case 'tests':
        return <AdminPage />;
      default:
        return (
          <LandingPage
            setActiveTab={setActiveTab}
            onSelectSample={handleSelectSample}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-200 flex flex-col selection:bg-blue-600 selection:text-white font-sans">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenExtension={() => setExtensionModalOpen(true)}
      />

      {/* Main Page Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {renderActiveTab()}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Modals */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      <ExtensionModal
        isOpen={extensionModalOpen}
        onClose={() => setExtensionModalOpen(false)}
      />

      <ScanDetailModal
        scan={selectedScanDetail}
        onClose={() => setSelectedScanDetail(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
