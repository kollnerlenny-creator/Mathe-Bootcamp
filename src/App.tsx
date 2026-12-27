import { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { AnalyticsView } from './components/AnalyticsView';
import { AuthScreen } from './components/AuthScreen';
import { BootcampView } from './components/BootcampView';
import { CommandPalette } from './components/CommandPalette';
import { DashboardView } from './components/DashboardView';
import { Sidebar } from './components/Sidebar';
import { StudyPlanView } from './components/StudyPlanView';
import { TheoryView, TheoryViewMode } from './components/TheoryView';
import { TrainingView } from './components/TrainingView';
import { authService } from './services/authService';
import {
  createInitialBootcampState,
  loadBootcampState,
  saveBootcampState,
} from './services/bootcampService';
import {
  Category,
  NavRoute,
  SolvedQuestionRecord,
  StudyPlanDay,
  Topic,
  UserProgress,
} from './types';
import { BootcampState } from './types/bootcamp';

const ROUTE_ORDER: Record<NavRoute, number> = {
  bootcamp: 0,
  dashboard: 1,
  theory: 2,
  plan: 3,
  training: 4,
  analytics: 5,
};

export default function App() {
  const [user, setUser] = useState<UserProgress | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  const [activeRoute, setActiveRoute] = useState<NavRoute>('bootcamp');
  const [routeDirection, setRouteDirection] = useState<'forward' | 'backward'>('forward');
  const activeRouteRef = useRef<NavRoute>('bootcamp');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bootcampState, setBootcampState] = useState<BootcampState>(() =>
    createInitialBootcampState()
  );

  // Theory navigation state
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [theoryCategory, setTheoryCategory] = useState<Category | 'all'>('all');
  const [theoryViewMode, setTheoryViewMode] = useState<TheoryViewMode>('topics');

  // Training navigation state
  const [trainingCategory, setTrainingCategory] = useState<Category | 'all'>('all');
  const [trainingTopicId, setTrainingTopicId] = useState<string | 'all'>('all');
  const [initialQuestionId, setInitialQuestionId] = useState<string | null>(null);

  if (fatalError) {
    throw fatalError;
  }

  // Subscribe to Firebase Cloud Auth or Local Guest fallback
  useEffect(() => {
    const unsubscribe = authService.subscribeAuth(
      (resolvedUser) => {
        setUser(resolvedUser);
        if (resolvedUser) {
          setBootcampState(loadBootcampState(resolvedUser.uid || resolvedUser.email));
        }
        setAuthReady(true);
      },
      (err) => {
        setFatalError(err);
        setAuthReady(true);
      }
    );
    return unsubscribe;
  }, []);

  const handleUpdateBootcampState = useCallback(
    (next: BootcampState) => {
      setBootcampState(next);
      if (user) {
        saveBootcampState(user.uid || user.email, next);
      }
    },
    [user]
  );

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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeRoute, selectedTopicId]);

  const runMutation = async (fn: () => Promise<UserProgress>) => {
    try {
      const updated = await fn();
      setUser(updated);
    } catch (err) {
      setFatalError(err instanceof Error ? err : new Error(String(err)));
    }
  };

  const navigateTo = useCallback((nextRoute: NavRoute) => {
    setRouteDirection(
      ROUTE_ORDER[nextRoute] >= ROUTE_ORDER[activeRouteRef.current] ? 'forward' : 'backward'
    );
    activeRouteRef.current = nextRoute;
    setActiveRoute(nextRoute);
  }, []);

  const handleLogout = async () => {
    await authService.logout();
    setUser(null);
    navigateTo('dashboard');
    setSelectedTopicId(null);
  };

  const handleToggleCompleted = (topicId: string) => {
    if (!user) return;
    void runMutation(() => authService.toggleTopicCompleted(user, topicId));
  };

  const handleToggleWeak = (topicId: string) => {
    if (!user) return;
    void runMutation(() => authService.toggleTopicWeak(user, topicId));
  };

  const handleSaveAttempt = (
    questionId: string,
    record: SolvedQuestionRecord,
    relatedTopicId: string
  ) => {
    if (!user) return;
    void runMutation(() =>
      authService.saveQuestionAttempt(user, questionId, record, relatedTopicId)
    );
  };

  const handleResetProgress = () => {
    if (!user) return;
    void runMutation(() => authService.resetProgress(user));
  };

  const handleSelectStartTrack = (category: Category) => {
    if (!user) return;
    void runMutation(() => authService.setStartTrack(user, category));
  };

  const handleSaveStudyPlanDay = async (day: StudyPlanDay) => {
    if (!user) return;
    await runMutation(() => authService.saveStudyPlanDay(user, day));
  };

  const handleOpenTopic = (topicId: string) => {
    setTheoryViewMode('topics');
    setSelectedTopicId(topicId);
    navigateTo('theory');
  };

  const handleOpenCategoryTheory = (category: Category) => {
    setTheoryViewMode('topics');
    setTheoryCategory(category);
    setSelectedTopicId(null);
    navigateTo('theory');
  };

  const handleOpenChecklist = () => {
    setSelectedTopicId(null);
    setTheoryViewMode('checklist');
    navigateTo('theory');
  };

  const handleStartTopicTraining = (topic: Topic) => {
    setTrainingCategory(topic.category);
    setTrainingTopicId(topic.id);
    setInitialQuestionId(null);
    navigateTo('training');
  };

  const handleStartCategoryTraining = (category: Category) => {
    setTrainingCategory(category);
    setTrainingTopicId('all');
    setInitialQuestionId(null);
    navigateTo('training');
  };

  const handleSelectQuestionFromSearch = (questionId: string) => {
    setTrainingTopicId('all');
    setInitialQuestionId(questionId);
    navigateTo('training');
  };

  const clearInitialQuestion = useCallback(() => {
    setInitialQuestionId(null);
  }, []);

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F7F3EA] text-[#241E18] flex flex-col items-center justify-center px-4">
        <div className="flex items-center gap-3 px-5 py-3.5 rounded-xl bg-[#FFFDF8] border border-[#E2D9C8] shadow-sm">
          <Loader2 className="w-4 h-4 text-[#B85021] animate-spin" />
          <span className="text-xs font-medium text-[#5B5146]">
            Lernbereich &amp; Cloud-Synchronisation werden geladen...
          </span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <AuthScreen
        onAuthenticated={(loggedInUser) => {
          setBootcampState(loadBootcampState(loggedInUser.uid || loggedInUser.email));
          setUser(loggedInUser);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#241E18] flex flex-col">
      {/* Sticky Top Navigation Bar */}
      <Sidebar
        activeRoute={activeRoute}
        onNavigate={(route) => {
          navigateTo(route);
          if (route !== 'theory') {
            setSelectedTopicId(null);
          } else {
            setTheoryViewMode('topics');
          }
          if (route === 'training') {
            setTrainingTopicId('all');
          }
        }}
        onOpenSearch={() => setSearchOpen(true)}
        user={user}
        onLogout={() => {
          void handleLogout();
        }}
        mobileOpen={mobileMenuOpen}
        onToggleMobile={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full overflow-x-clip">
        <div
          key={activeRoute}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 ${
            routeDirection === 'forward' ? 'animate-page-forward' : 'animate-page-backward'
          }`}
        >
          {activeRoute === 'bootcamp' && (
            <BootcampView
              user={user}
              bootcampState={bootcampState}
              onUpdateState={handleUpdateBootcampState}
              onOpenTopic={handleOpenTopic}
              onSaveQuestionAttempt={handleSaveAttempt}
              onToggleTopicCompleted={handleToggleCompleted}
            />
          )}

          {activeRoute === 'dashboard' && (
            <DashboardView
              user={user}
              bootcampState={bootcampState}
              onNavigateBootcamp={() => navigateTo('bootcamp')}
              onSelectStartTrack={handleSelectStartTrack}
              onOpenTopic={handleOpenTopic}
              onOpenCategoryTheory={handleOpenCategoryTheory}
              onOpenChecklist={handleOpenChecklist}
              onNavigatePlan={() => navigateTo('plan')}
              onNavigateTraining={() => {
                setTrainingCategory('all');
                setTrainingTopicId('all');
                navigateTo('training');
              }}
              onNavigateAnalytics={() => navigateTo('analytics')}
            />
          )}

          {activeRoute === 'theory' && (
            <TheoryView
              user={user}
              selectedTopicId={selectedTopicId}
              viewMode={theoryViewMode}
              onViewModeChange={setTheoryViewMode}
              categoryFilter={theoryCategory}
              onCategoryFilterChange={setTheoryCategory}
              onSelectTopic={setSelectedTopicId}
              onToggleCompleted={handleToggleCompleted}
              onToggleWeak={handleToggleWeak}
              onSaveAttempt={handleSaveAttempt}
              onStartTopicTraining={handleStartTopicTraining}
            />
          )}

          {activeRoute === 'plan' && (
            <StudyPlanView
              user={user}
              onSaveStudyPlanDay={handleSaveStudyPlanDay}
              onOpenTopic={handleOpenTopic}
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
