import { useEffect, useMemo, useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  Dumbbell,
  Flame,
  Info,
  MoonStar,
  Sparkles,
  Award,
  Activity,
  ChevronLeft,
} from 'lucide-react';
import { EquipmentMode, Exercise, MuscleId } from './types';
import { ALL_MUSCLE_IDS, MUSCLES, WEEKLY_PLAN } from './data/workouts';
import { MuscleBodyMap } from './components/MuscleBodyMap';
import { ExerciseAnimation } from './components/ExerciseAnimation';
import { ExerciseDetailModal } from './components/ExerciseDetailModal';
import { MuscleExplorerView } from './components/MuscleExplorerView';
import { SourcesAndProgressView } from './components/SourcesAndProgressView';

type TabKey = 'today' | 'schedule' | 'muscles' | 'sources';

const STORAGE_COMPLETED_KEY = 'tamrini_completed_v1';
const STORAGE_EQUIPMENT_KEY = 'tamrini_equipment_v1';

export function App() {
  const todayDayIndex = useMemo(() => new Date().getDay(), []); // 0=Sun ... 6=Sat
  const [activeTab, setActiveTab] = useState<TabKey>('today');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(todayDayIndex);
  const [activeExercise, setActiveExercise] = useState<{
    exercise: Exercise;
    accentColor: string;
  } | null>(null);

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COMPLETED_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [equipmentMode, setEquipmentMode] = useState<EquipmentMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_EQUIPMENT_KEY);
      return saved === 'home' ? 'home' : 'all';
    } catch {
      return 'all';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_EQUIPMENT_KEY, equipmentMode);
    } catch {
      // Ignore storage quota errors
    }
  }, [equipmentMode]);

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedDay = WEEKLY_PLAN[selectedDayIndex];
  const isTodaySelected = selectedDayIndex === todayDayIndex;

  const dayPrimaryMuscles = useMemo(() => {
    const set = new Set<MuscleId>();
    selectedDay.exercises.forEach((ex) => ex.primaryMuscles.forEach((m) => set.add(m)));
    return Array.from(set);
  }, [selectedDay]);

  const daySecondaryMuscles = useMemo(() => {
    const set = new Set<MuscleId>();
    selectedDay.exercises.forEach((ex) =>
      ex.secondaryMuscles.forEach((m) => {
        if (!dayPrimaryMuscles.includes(m)) set.add(m);
      })
    );
    return Array.from(set);
  }, [selectedDay, dayPrimaryMuscles]);

  const dayCompletedCount = selectedDay.exercises.filter((ex) =>
    completedIds.includes(ex.id)
  ).length;
  const dayTotalCount = selectedDay.exercises.length;
  const dayProgressPct =
    dayTotalCount > 0 ? Math.round((dayCompletedCount / dayTotalCount) * 100) : 0;

  const formattedDateAr = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('ar-SA', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }).format(new Date());
    } catch {
      return WEEKLY_PLAN[todayDayIndex].dayNameAr;
    }
  }, [todayDayIndex]);

  const handleJumpToDay = (dayIdx: number) => {
    setSelectedDayIndex(dayIdx);
    setActiveTab('today');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100 flex justify-center">
      {/* Mobile App Container */}
      <div className="w-full max-w-md min-h-dvh flex flex-col bg-slate-950 sm:border-x sm:border-slate-800/80 relative">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-4 pt-3 pb-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-slate-950 shadow-lg shadow-emerald-500/20">
                <Dumbbell className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <h1 className="text-base font-black text-white leading-tight">تمريني المعتمد</h1>
                <p className="text-[11px] text-slate-400 font-medium">{formattedDateAr}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleJumpToDay(todayDayIndex)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border transition flex items-center gap-1 ${
                WEEKLY_PLAN[todayDayIndex].isRestDay
                  ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                  : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
              }`}
            >
              {WEEKLY_PLAN[todayDayIndex].isRestDay ? (
                <>
                  <MoonStar className="w-3.5 h-3.5" />
                  اليوم: إجازة
                </>
              ) : (
                <>
                  <Flame className="w-3.5 h-3.5" />
                  تمرين اليوم
                </>
              )}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-4 pt-3 pb-24 space-y-4">
          {activeTab === 'today' && (
            <>
              {/* 7-Day Horizontal Strip */}
              <div className="grid grid-cols-7 gap-1 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
                {WEEKLY_PLAN.map((day) => {
                  const isSelected = day.dayIndex === selectedDayIndex;
                  const isToday = day.dayIndex === todayDayIndex;
                  const allDone =
                    !day.isRestDay &&
                    day.exercises.length > 0 &&
                    day.exercises.every((ex) => completedIds.includes(ex.id));

                  return (
                    <button
                      key={day.dayIndex}
                      type="button"
                      onClick={() => setSelectedDayIndex(day.dayIndex)}
                      className={`relative flex flex-col items-center justify-center py-2 px-0.5 rounded-xl text-[10px] font-bold transition ${
                        isSelected
                          ? day.isRestDay
                            ? 'bg-sky-500 text-slate-950 shadow-md'
                            : 'bg-emerald-500 text-slate-950 shadow-md'
                          : 'text-slate-300 hover:bg-slate-800/80'
                      }`}
                    >
                      <span className="truncate">{day.dayShortAr}</span>
                      <span className="mt-1">
                        {day.isRestDay ? (
                          <MoonStar
                            className={`w-3 h-3 ${isSelected ? 'text-slate-950' : 'text-sky-400'}`}
                          />
                        ) : allDone ? (
                          <CheckCircle2
                            className={`w-3 h-3 ${isSelected ? 'text-slate-950' : 'text-emerald-400'}`}
                          />
                        ) : (
                          <span
                            className="block w-2 h-2 rounded-full"
                            style={{
                              backgroundColor: isSelected ? '#020617' : day.accentColor,
                            }}
                          />
                        )}
                      </span>
                      {isToday && (
                        <span
                          className={`mt-0.5 text-[8px] font-black ${
                            isSelected ? 'text-slate-900' : 'text-amber-400'
                          }`}
                        >
                          اليوم
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* REST DAY VIEW (Thu, Fri, Sat) */}
              {selectedDay.isRestDay ? (
                <div className="space-y-4">
                  <div className="rounded-3xl bg-gradient-to-br from-sky-950/70 via-slate-900 to-slate-900 border border-sky-500/30 p-5 text-center space-y-3">
                    <div className="w-16 h-16 mx-auto rounded-3xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
                      <MoonStar className="w-8 h-8" />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-extrabold bg-sky-500/15 text-sky-300 border border-sky-500/30 mb-2">
                        {isTodaySelected ? 'يومك اليوم' : `يوم ${selectedDay.dayNameAr}`} •{' '}
                        {selectedDay.focusBadgeAr}
                      </span>
                      <h2 className="text-xl font-black text-white">{selectedDay.titleAr}</h2>
                      <p className="text-xs text-slate-300 mt-1">{selectedDay.subtitleAr}</p>
                    </div>

                    <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-3.5 text-right">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-sky-300 mb-1">
                        <Award className="w-4 h-4" />
                        لماذا الإجازة جزء أساسي من البرنامج؟
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {selectedDay.scientificRationaleAr}
                      </p>
                    </div>
                  </div>

                  {/* Optional Recovery Tips */}
                  <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 space-y-2.5">
                    <h3 className="text-sm font-extrabold text-white">
                      توصيات الاستشفاء الاختيارية ليوم {selectedDay.dayNameAr}
                    </h3>
                    {selectedDay.restTipsAr?.map((tip, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-slate-950/70 border border-slate-800/80 p-3 space-y-1"
                      >
                        <p className="text-xs font-extrabold text-emerald-300">{tip.title}</p>
                        <p className="text-xs text-slate-300 leading-relaxed">{tip.detail}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleJumpToDay(0)}
                    className="w-full py-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5 transition"
                  >
                    استعرض تمارين الأحد (بداية الأسبوع)
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                /* TRAINING DAY VIEW (Sun, Mon, Tue, Wed) */
                <div className="space-y-4">
                  {/* Day Hero + Today's Animated Target Muscle Map */}
                  <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-black text-slate-950"
                            style={{ backgroundColor: selectedDay.accentColor }}
                          >
                            {selectedDay.dayNameAr}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                            <Clock className="w-3.5 h-3.5" />
                            {selectedDay.estimatedMinutes} دقيقة
                          </span>
                        </div>
                        <h2 className="text-lg font-black text-white leading-snug">
                          {selectedDay.titleAr}
                        </h2>
                        <p className="text-xs text-slate-400 mt-0.5">{selectedDay.subtitleAr}</p>
                      </div>

                      <div className="text-left shrink-0">
                        <span className="text-sm font-black text-emerald-400">
                          {dayCompletedCount}/{dayTotalCount}
                        </span>
                        <p className="text-[10px] text-slate-400">مكتمل</p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${dayProgressPct}%`,
                          backgroundColor: selectedDay.accentColor,
                        }}
                      />
                    </div>

                    {/* Daily Muscle Preview */}
                    <div className="rounded-2xl bg-slate-950/75 border border-slate-800/80 p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-extrabold text-slate-200">
                          العضلات المستهدفة في حصة {selectedDay.dayNameAr}
                        </span>
                        <div className="flex items-center gap-2 text-[10px] font-bold">
                          <span className="text-rose-300">● رئيسية</span>
                          <span className="text-amber-300">● مساعدة</span>
                        </div>
                      </div>
                      <MuscleBodyMap
                        primaryMuscles={dayPrimaryMuscles}
                        secondaryMuscles={daySecondaryMuscles}
                        compact
                      />
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {dayPrimaryMuscles.map((m) => (
                          <span
                            key={m}
                            className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/25"
                          >
                            {MUSCLES[m].nameAr}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-2 rounded-2xl bg-slate-800/40 p-2.5 text-[11px] text-slate-300 leading-relaxed">
                      <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <p>{selectedDay.scientificRationaleAr}</p>
                    </div>
                  </div>

                  {/* Exercises List */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                      <h3 className="text-sm font-extrabold text-white">
                        تمارين اليوم ({selectedDay.exercises.length})
                      </h3>
                      <span className="text-[11px] text-slate-400">
                        اضغط على أي تمرين لعرض الشرح والمؤقت
                      </span>
                    </div>

                    {selectedDay.exercises.map((exercise, index) => {
                      const isDone = completedIds.includes(exercise.id);
                      return (
                        <div
                          key={exercise.id}
                          className={`rounded-3xl border p-3.5 transition ${
                            isDone
                              ? 'bg-emerald-950/20 border-emerald-500/40'
                              : 'bg-slate-900 border-slate-800'
                          }`}
                        >
                          {/* Top Row */}
                          <div className="flex items-start justify-between gap-2 mb-2.5">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveExercise({
                                  exercise,
                                  accentColor: selectedDay.accentColor,
                                })
                              }
                              className="flex-1 text-right min-w-0"
                            >
                              <div className="flex items-center gap-1.5 mb-1">
                                <span className="w-5 h-5 rounded-lg bg-slate-800 text-[10px] font-black text-slate-300 flex items-center justify-center">
                                  {index + 1}
                                </span>
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-500/15 text-amber-300 border border-amber-500/25">
                                  {exercise.sourceOrg}
                                </span>
                                <span className="text-[10px] font-bold text-slate-400">
                                  {exercise.sets} • {exercise.reps}
                                </span>
                              </div>
                              <h4 className="text-sm font-extrabold text-white leading-snug">
                                {exercise.nameAr}
                              </h4>
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleComplete(exercise.id)}
                              className={`p-1.5 rounded-xl transition shrink-0 ${
                                isDone
                                  ? 'text-emerald-400 bg-emerald-500/15'
                                  : 'text-slate-500 hover:text-slate-300 bg-slate-800/70'
                              }`}
                              aria-label={isDone ? 'إلغاء الإكمال' : 'تحديد كمكتمل'}
                            >
                              {isDone ? (
                                <CheckCircle2 className="w-6 h-6" />
                              ) : (
                                <Circle className="w-6 h-6" />
                              )}
                            </button>
                          </div>

                          {/* Inline Real Exercise Photo / Sequence */}
                          <ExerciseAnimation
                            exerciseId={exercise.id}
                            exerciseNameAr={exercise.nameAr}
                            animation={exercise.animation}
                            accentColor={selectedDay.accentColor}
                            compact
                          />

                          {/* Muscle Tags + Open Modal CTA */}
                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <div className="flex flex-wrap gap-1 min-w-0">
                              {exercise.primaryMuscles.map((m) => (
                                <span
                                  key={m}
                                  className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/25"
                                >
                                  {MUSCLES[m].nameAr}
                                </span>
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setActiveExercise({
                                  exercise,
                                  accentColor: selectedDay.accentColor,
                                })
                              }
                              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-extrabold text-cyan-300 shrink-0 transition"
                            >
                              العضلات والخطوات
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}

          {/* TAB 2: WEEKLY SCHEDULE */}
          {activeTab === 'schedule' && (
            <div className="space-y-3">
              <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-black text-white">الجدول الأسبوعي المتوازن</h2>
                  <span className="px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {ALL_MUSCLE_IDS.length} / {ALL_MUSCLE_IDS.length} عضلة
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  جدول علمي من 4 أيام تدريبية (الأحد إلى الأربعاء) يغطي كل عضلات الجسم بنسبة 100%،
                  تليه 3 أيام إجازة رسمية (الخميس، الجمعة، السبت) للاستشفاء والبناء العضلي.
                </p>
              </div>

              {WEEKLY_PLAN.map((day) => {
                const isToday = day.dayIndex === todayDayIndex;
                const doneCount = day.exercises.filter((ex) =>
                  completedIds.includes(ex.id)
                ).length;
                const isDayDone =
                  !day.isRestDay && day.exercises.length > 0 && doneCount === day.exercises.length;

                return (
                  <button
                    key={day.dayIndex}
                    type="button"
                    onClick={() => handleJumpToDay(day.dayIndex)}
                    className={`w-full text-right rounded-3xl border p-4 transition flex items-center justify-between gap-3 ${
                      day.isRestDay
                        ? 'bg-sky-950/20 border-sky-800/40 hover:border-sky-600/50'
                        : isDayDone
                          ? 'bg-emerald-950/25 border-emerald-500/40'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="px-2.5 py-0.5 rounded-lg text-[11px] font-black text-slate-950"
                          style={{
                            backgroundColor: day.isRestDay ? '#38bdf8' : day.accentColor,
                          }}
                        >
                          {day.dayNameAr}
                        </span>
                        {isToday && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-500/20 text-amber-300">
                            اليوم
                          </span>
                        )}
                        <span className="text-[11px] font-semibold text-slate-400">
                          {day.isRestDay ? 'إجازة واستشفاء' : `${day.exercises.length} تمارين`}
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold text-white truncate">{day.titleAr}</h3>
                      <p className="text-[11px] text-slate-400 truncate">{day.focusBadgeAr}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {day.isRestDay ? (
                        <MoonStar className="w-6 h-6 text-sky-400" />
                      ) : (
                        <div className="text-left">
                          <span className="text-xs font-black text-emerald-400">
                            {doneCount}/{day.exercises.length}
                          </span>
                        </div>
                      )}
                      <ChevronLeft className="w-4 h-4 text-slate-500" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* TAB 3: MUSCLE MAP EXPLORER */}
          {activeTab === 'muscles' && (
            <MuscleExplorerView
              completedIds={completedIds}
              onOpenExercise={(exercise, accentColor) =>
                setActiveExercise({ exercise, accentColor })
              }
              onJumpToDay={handleJumpToDay}
            />
          )}

          {/* TAB 4: SOURCES & PROGRESS */}
          {activeTab === 'sources' && (
            <SourcesAndProgressView
              completedIds={completedIds}
              equipmentMode={equipmentMode}
              onChangeEquipmentMode={setEquipmentMode}
              onResetWeek={() => setCompletedIds([])}
            />
          )}
        </main>

        {/* Bottom Mobile Tab Bar */}
        <nav
          aria-label="التنقل الرئيسي"
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
        >
          <div className="grid grid-cols-4 gap-1">
            {[
              { key: 'today' as TabKey, label: 'اليوم', icon: Sparkles },
              { key: 'schedule' as TabKey, label: 'الجدول', icon: CalendarDays },
              { key: 'muscles' as TabKey, label: 'العضلات', icon: Activity },
              { key: 'sources' as TabKey, label: 'المصادر', icon: Award },
            ].map(({ key, label, icon: Icon }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition ${
                    active
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
                  <span className="text-[11px] font-bold mt-0.5">{label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Exercise Detail & Animation Modal */}
        {activeExercise && (
          <ExerciseDetailModal
            exercise={activeExercise.exercise}
            accentColor={activeExercise.accentColor}
            isCompleted={completedIds.includes(activeExercise.exercise.id)}
            equipmentMode={equipmentMode}
            onToggleComplete={toggleComplete}
            onClose={() => setActiveExercise(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
