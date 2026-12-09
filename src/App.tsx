import { useCallback, useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import {
  MULTIPLE_CHOICE_QUESTIONS,
  TRUE_FALSE_QUESTIONS,
} from './data/questions';
import type {
  ActiveExamSession,
  AppView,
  ExamAttemptRecord,
  PracticeProgressState,
  StudentInfo,
} from './types/quiz';
import { gradeExam } from './utils/ScoringUtils';
import {
  clearExamHistory,
  loadActiveExamSession,
  loadExamHistory,
  loadPracticeProgress,
  loadStudentInfo,
  loadTheme,
  resetPracticeProgress,
  saveActiveExamSession,
  saveExamAttempt,
  savePracticeProgress,
  saveStudentInfo,
  saveTheme,
} from './utils/storage';
import { ExamPage } from './components/ExamPage';
import { ExamSetup } from './components/ExamSetup';
import { HistoryPage } from './components/HistoryPage';
import { HomePage } from './components/HomePage';
import { PracticePage } from './components/PracticePage';
import { ResultPage } from './components/ResultPage';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [view, setView] = useState<AppView>('home');

  const [practiceProgress, setPracticeProgress] = useState<PracticeProgressState>(
    () => loadPracticeProgress()
  );
  const [studentInfo, setStudentInfo] = useState<StudentInfo>(() =>
    loadStudentInfo()
  );
  const [activeExam, setActiveExam] = useState<ActiveExamSession | null>(() =>
    loadActiveExamSession()
  );
  const [examHistory, setExamHistory] = useState<ExamAttemptRecord[]>(() =>
    loadExamHistory()
  );
  const [selectedResult, setSelectedResult] = useState<ExamAttemptRecord | null>(
    null
  );
  const [shouldCelebrate, setShouldCelebrate] = useState(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleUpdatePractice = useCallback((next: PracticeProgressState) => {
    setPracticeProgress(next);
    savePracticeProgress(next);
  }, []);

  const handleResetPractice = useCallback(() => {
    const fresh = resetPracticeProgress();
    setPracticeProgress(fresh);
  }, []);

  const handleStartPractice = (
    initialFilter: 'all' | 'wrong-only' = 'all'
  ) => {
    const updated: PracticeProgressState = {
      ...practiceProgress,
      lastFilter: initialFilter,
      lastQuestionId: null,
    };
    handleUpdatePractice(updated);
    setView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeWrongFromExam = (wrongIds: string[]) => {
    // Merge exam wrong questions into practice wrong list and clear old practice answers for those wrong questions so student can re-practice interactively!
    const nextMc = { ...practiceProgress.mcAnswers };
    const nextTf = { ...practiceProgress.tfAnswers };
    for (const id of wrongIds) {
      delete nextMc[id];
      delete nextTf[id];
    }
    const mergedWrong = Array.from(
      new Set([...practiceProgress.wrongQuestionIds, ...wrongIds])
    );

    const updated: PracticeProgressState = {
      mcAnswers: nextMc,
      tfAnswers: nextTf,
      wrongQuestionIds: mergedWrong,
      lastFilter: 'wrong-only',
      lastQuestionId: wrongIds[0] ?? null,
    };
    handleUpdatePractice(updated);
    setView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartNewExam = (student: StudentInfo, shuffle: boolean) => {
    setStudentInfo(student);
    saveStudentInfo(student);

    const mcIds = MULTIPLE_CHOICE_QUESTIONS.map((q) => q.id);
    const tfIds = TRUE_FALSE_QUESTIONS.map((q) => q.id);

    const questionOrderIds = shuffle
      ? [...shuffleArray(mcIds), ...shuffleArray(tfIds)]
      : [...mcIds, ...tfIds];

    const newSession: ActiveExamSession = {
      student,
      questionOrderIds,
      shuffled: shuffle,
      answers: { mc: {}, tf: {} },
      flaggedIds: [],
      currentIndex: 0,
      startedAt: Date.now(),
      elapsedSeconds: 0,
    };

    setActiveExam(newSession);
    saveActiveExamSession(newSession);
    setView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateExamSession = useCallback((next: ActiveExamSession) => {
    setActiveExam(next);
    saveActiveExamSession(next);
  }, []);

  const handleSubmitFinalExam = (finalSession: ActiveExamSession) => {
    const summary = gradeExam(finalSession.answers);
    const record: ExamAttemptRecord = {
      id: `exam-${Date.now()}`,
      student: finalSession.student,
      completedAt: new Date().toISOString(),
      durationSeconds: finalSession.elapsedSeconds,
      shuffled: finalSession.shuffled,
      questionOrderIds: finalSession.questionOrderIds,
      answers: finalSession.answers,
      summary,
    };

    const updatedHistory = saveExamAttempt(record);
    setExamHistory(updatedHistory);
    setActiveExam(null);
    saveActiveExamSession(null);
    setSelectedResult(record);
    setShouldCelebrate(true);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    clearExamHistory();
    setExamHistory([]);
  };

  const handleViewHistoryAttempt = (record: ExamAttemptRecord) => {
    setSelectedResult(record);
    setShouldCelebrate(false);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      {/* Top Bar: Strict 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => setView('home')}
            className="text-left text-base font-extrabold tracking-tight text-slate-950 hover:text-[#F37021] transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-lg dark:text-white"
          >
            TIN HỌC 12
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-6 text-sm font-semibold md:flex"
          >
            <button
              type="button"
              onClick={() => setView('home')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                view === 'home'
                  ? 'text-[#F37021]'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => handleStartPractice('all')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                view === 'practice'
                  ? 'text-[#F37021]'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Ôn tập
            </button>
            <button
              type="button"
              onClick={() => setView(activeExam ? 'exam' : 'exam-setup')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                view === 'exam-setup' || view === 'exam'
                  ? 'text-[#F37021]'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Kiểm tra thử
            </button>
            <button
              type="button"
              onClick={() => setView('history')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                view === 'history'
                  ? 'text-[#F37021]'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Lịch sử
            </button>
          </nav>

          {/* Zone 3: Primary action / Theme switch */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={
                theme === 'light'
                  ? 'Chuyển sang giao diện tối'
                  : 'Chuyển sang giao diện sáng'
              }
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Giao diện tối</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>Giao diện sáng</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {/* Mobile navigation links (non-sticky to keep sticky header compact on mobile) */}
        <nav
          aria-label="Điều hướng di động"
          className="mb-5 grid grid-cols-4 gap-1 rounded-xl border border-slate-200 bg-white p-1 text-center text-xs font-semibold md:hidden dark:border-slate-800 dark:bg-slate-900"
        >
          <button
            type="button"
            onClick={() => setView('home')}
            className={`min-h-9 rounded-lg px-2 py-1.5 whitespace-nowrap transition-colors ${
              view === 'home'
                ? 'bg-[#F37021] text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Trang chủ
          </button>
          <button
            type="button"
            onClick={() => handleStartPractice('all')}
            className={`min-h-9 rounded-lg px-2 py-1.5 whitespace-nowrap transition-colors ${
              view === 'practice'
                ? 'bg-[#F37021] text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Ôn tập
          </button>
          <button
            type="button"
            onClick={() => setView(activeExam ? 'exam' : 'exam-setup')}
            className={`min-h-9 rounded-lg px-2 py-1.5 whitespace-nowrap transition-colors ${
              view === 'exam-setup' || view === 'exam'
                ? 'bg-[#F37021] text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Kiểm tra
          </button>
          <button
            type="button"
            onClick={() => setView('history')}
            className={`min-h-9 rounded-lg px-2 py-1.5 whitespace-nowrap transition-colors ${
              view === 'history'
                ? 'bg-[#F37021] text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Lịch sử
          </button>
        </nav>

        {view === 'home' && (
          <HomePage
            practiceProgress={practiceProgress}
            examHistory={examHistory}
            onStartPractice={handleStartPractice}
            onStartExamSetup={() => setView('exam-setup')}
            onOpenHistory={() => setView('history')}
          />
        )}

        {view === 'practice' && (
          <PracticePage
            progress={practiceProgress}
            onUpdateProgress={handleUpdatePractice}
            onResetProgress={handleResetPractice}
            onGoHome={() => setView('home')}
          />
        )}

        {view === 'exam-setup' && (
          <ExamSetup
            initialStudent={studentInfo}
            activeSession={activeExam}
            onStartExam={handleStartNewExam}
            onResumeSession={() => setView('exam')}
            onDiscardSession={() => {
              setActiveExam(null);
              saveActiveExamSession(null);
            }}
            onGoHome={() => setView('home')}
          />
        )}

        {view === 'exam' && activeExam && (
          <ExamPage
            session={activeExam}
            onUpdateSession={handleUpdateExamSession}
            onSubmitFinal={handleSubmitFinalExam}
          />
        )}

        {view === 'result' && selectedResult && (
          <ResultPage
            record={selectedResult}
            celebrate={shouldCelebrate}
            onPracticeWrong={handlePracticeWrongFromExam}
            onRetakeExam={() => setView('exam-setup')}
            onOpenHistory={() => setView('history')}
            onGoHome={() => setView('home')}
          />
        )}

        {view === 'history' && (
          <HistoryPage
            history={examHistory}
            onViewAttempt={handleViewHistoryAttempt}
            onClearHistory={handleClearHistory}
            onStartExamSetup={() => setView('exam-setup')}
            onGoHome={() => setView('home')}
          />
        )}
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <p className="font-semibold text-slate-700 dark:text-slate-300">
            FPT School Bắc Ninh · Tin học 12 – Chinh phục Cuối kì I
          </p>
          <p>Ôn tập thông minh – Tự tin chinh phục điểm 10</p>
        </div>
      </footer>
    </div>
  );
}
