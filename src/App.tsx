import { useCallback, useEffect, useState } from 'react';
import { Menu, Search, Terminal } from 'lucide-react';
import { AnalyticsView } from './components/AnalyticsView';
import { AuthScreen } from './components/AuthScreen';
import { CommandPalette } from './components/CommandPalette';
import { DashboardView } from './components/DashboardView';
import { Sidebar } from './components/Sidebar';
import { TheoryView } from './components/TheoryView';
import { TrainingView } from './components/TrainingView';
import { authService } from './services/authService';
import { Category, NavRoute, SolvedQuestionRecord, Topic, UserProgress } from './types';

export default function App() {
  const [user, setUser] = useState<UserProgress | null>(() => authService.getCurrentUser());
  const [activeRoute, setActiveRoute] = useState<NavRoute>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Theory navigation state
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [theoryCategory, setTheoryCategory] = useState<Category | 'all'>('all');

  // Training navigation state
  const [trainingCategory, setTrainingCategory] = useState<Category | 'all'>('all');
  const [trainingTopicId, setTrainingTopicId] = useState<string | 'all'>('all');
  const [initialQuestionId, setInitialQuestionId] = useState<string | null>(null);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (!user) return;
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [user]);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setActiveRoute('dashboard');
    setSelectedTopicId(null);
  };

  const handleToggleCompleted = (topicId: string) => {
    if (!user) return;
    const updated = authService.toggleTopicCompleted(user.email, topicId);
    if (updated) setUser(updated);
  };

  const handleToggleWeak = (topicId: string) => {
    if (!user) return;
    const updated = authService.toggleTopicWeak(user.email, topicId);
    if (updated) setUser(updated);
  };

  const handleSaveAttempt = (
    questionId: string,
    record: SolvedQuestionRecord,
    relatedTopicId: string
  ) => {
    if (!user) return;
    const updated = authService.saveQuestionAttempt(
      user.email,
      questionId,
      record,
      relatedTopicId
    );
    if (updated) setUser(updated);
  };

  const handleResetProgress = () => {
    if (!user) return;
    const fresh = authService.resetProgress(user.email);
    setUser(fresh);
  };

  const handleSelectStartTrack = (category: Category) => {
    if (!user) return;
    const updated = authService.setStartTrack(user.email, category);
    if (updated) setUser(updated);
  };

  const handleOpenTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setActiveRoute('theory');
  };

  const handleOpenCategoryTheory = (category: Category) => {
    setTheoryCategory(category);
    setSelectedTopicId(null);
    setActiveRoute('theory');
  };

  const handleStartTopicTraining = (topic: Topic) => {
    setTrainingCategory(topic.category);
    setTrainingTopicId(topic.id);
    setInitialQuestionId(null);
    setActiveRoute('training');
  };

  const handleStartCategoryTraining = (category: Category) => {
    setTrainingCategory(category);
    setTrainingTopicId('all');
    setInitialQuestionId(null);
    setActiveRoute('training');
  };

  const handleSelectQuestionFromSearch = (questionId: string) => {
    setTrainingTopicId('all');
    setInitialQuestionId(questionId);
    setActiveRoute('training');
  };

  const clearInitialQuestion = useCallback(() => {
    setInitialQuestionId(null);
  }, []);

  if (!user) {
    return <AuthScreen onAuthenticated={(loggedInUser) => setUser(loggedInUser)} />;
  }

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F7F8F8] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <Sidebar
        activeRoute={activeRoute}
        onNavigate={(route) => {
          setActiveRoute(route);
          if (route !== 'theory') {
            setSelectedTopicId(null);
          }
          if (route === 'training') {
            setTrainingTopicId('all');
          }
        }}
        onOpenSearch={() => setSearchOpen(true)}
        user={user}
        onLogout={handleLogout}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Header Bar */}
      <div className="lg:hidden sticky top-0 z-20 bg-[#121316]/95 backdrop-blur-xs border-b border-[#222327] px-4 py-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Menü öffnen"
          className="p-2 -ml-1 rounded-lg text-[#F7F8F8] hover:bg-[#1A1C21]"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#F7F8F8]">
          <Terminal className="w-3.5 h-3.5 text-[#5E6AD2]" />
          <span>ABI27 // MATHE-LK</span>
        </div>

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Schnellsuche öffnen"
          className="p-2 -mr-1 rounded-lg text-[#8A8F98] hover:text-[#F7F8F8] hover:bg-[#1A1C21]"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64 min-w-0">
        <div className="max-w-5xl mx-auto p-5 sm:p-8">
          {activeRoute === 'dashboard' && (
            <DashboardView
              user={user}
              onSelectStartTrack={handleSelectStartTrack}
              onOpenTopic={handleOpenTopic}
              onOpenCategoryTheory={handleOpenCategoryTheory}
              onNavigateTraining={() => {
                setTrainingCategory('all');
                setTrainingTopicId('all');
                setActiveRoute('training');
              }}
              onNavigateAnalytics={() => setActiveRoute('analytics')}
            />
          )}

          {activeRoute === 'theory' && (
            <TheoryView
              user={user}
              selectedTopicId={selectedTopicId}
              categoryFilter={theoryCategory}
              onCategoryFilterChange={setTheoryCategory}
              onSelectTopic={setSelectedTopicId}
              onToggleCompleted={handleToggleCompleted}
              onToggleWeak={handleToggleWeak}
              onSaveAttempt={handleSaveAttempt}
              onStartTopicTraining={handleStartTopicTraining}
            />
          )}

          {activeRoute === 'training' && (
            <TrainingView
              user={user}
              initialCategory={trainingCategory}
              initialTopicId={trainingTopicId}
              initialQuestionId={initialQuestionId}
              onClearInitialQuestion={clearInitialQuestion}
              onSaveAttempt={handleSaveAttempt}
              onOpenTopic={handleOpenTopic}
            />
          )}

          {activeRoute === 'analytics' && (
            <AnalyticsView
              user={user}
              onOpenTopic={handleOpenTopic}
              onStartCategoryTraining={handleStartCategoryTraining}
              onResetProgress={handleResetProgress}
            />
          )}
        </div>
      </main>

      {/* Global Command+K Search Palette */}
      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTopic={handleOpenTopic}
        onSelectQuestion={handleSelectQuestionFromSearch}
      />
    </div>
  );
}
