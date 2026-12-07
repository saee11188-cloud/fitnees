import React, { useMemo, useState } from 'react';
import { CheckCircle2, Sparkles, ArrowLeft } from 'lucide-react';
import { Exercise, MuscleId } from '../types';
import { ALL_MUSCLE_IDS, MUSCLES, WEEKLY_PLAN } from '../data/workouts';
import { MuscleBodyMap } from './MuscleBodyMap';

interface MuscleExplorerViewProps {
  completedIds: string[];
  onOpenExercise: (exercise: Exercise, accentColor: string) => void;
  onJumpToDay: (dayIndex: number) => void;
}

export const MuscleExplorerView: React.FC<MuscleExplorerViewProps> = ({
  completedIds,
  onOpenExercise,
  onJumpToDay,
}) => {
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleId>('chest');
  const [mapMode, setMapMode] = useState<'plan' | 'progress'>('plan');

  const completedMuscles = useMemo(() => {
    const set = new Set<MuscleId>();
    WEEKLY_PLAN.forEach((day) => {
      day.exercises.forEach((ex) => {
        if (completedIds.includes(ex.id)) {
          ex.primaryMuscles.forEach((m) => set.add(m));
        }
      });
    });
    return Array.from(set);
  }, [completedIds]);

  const exercisesForSelected = useMemo(() => {
    const list: { dayIndex: number; dayNameAr: string; accentColor: string; exercise: Exercise; isPrimary: boolean }[] = [];
    WEEKLY_PLAN.forEach((day) => {
      day.exercises.forEach((ex) => {
        const isPrimary = ex.primaryMuscles.includes(selectedMuscle);
        const isSecondary = ex.secondaryMuscles.includes(selectedMuscle);
        if (isPrimary || isSecondary) {
          list.push({
            dayIndex: day.dayIndex,
            dayNameAr: day.dayNameAr,
            accentColor: day.accentColor,
            exercise: ex,
            isPrimary,
          });
        }
      });
    });
    return list.sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary));
  }, [selectedMuscle]);

  const coveredList = mapMode === 'plan' ? ALL_MUSCLE_IDS : completedMuscles;
  const coveragePct = Math.round((coveredList.length / ALL_MUSCLE_IDS.length) * 100);
  const muscleInfo = MUSCLES[selectedMuscle];

  return (
    <div className="space-y-4">
      {/* Header Coverage Card */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-900/60 border border-slate-800 p-4">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div>
            <h2 className="text-base font-extrabold text-white">خريطة تغطية عضلات الجسم</h2>
            <p className="text-xs text-slate-400">
              اضغط على أي عضلة في الجسم لمعرفة يومها وتمارينها
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-xl text-xs font-extrabold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            {coveredList.length} / {ALL_MUSCLE_IDS.length} عضلة
          </span>
        </div>

        {/* Toggle Plan vs Completed */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800 my-3">
          <button
            type="button"
            onClick={() => setMapMode('plan')}
            className={`py-1.5 px-2 rounded-lg text-xs font-bold transition ${
              mapMode === 'plan'
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            تغطية الجدول (100%)
          </button>
          <button
            type="button"
            onClick={() => setMapMode('progress')}
            className={`py-1.5 px-2 rounded-lg text-xs font-bold transition ${
              mapMode === 'progress'
                ? 'bg-cyan-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            إنجازك الفعلي ({completedMuscles.length})
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden mb-4">
          <div
            className="h-full rounded-full bg-gradient-to-l from-emerald-400 to-cyan-400 transition-all duration-500"
            style={{ width: `${coveragePct}%` }}
          />
        </div>

        <MuscleBodyMap
          coveredMuscles={coveredList}
          selectedMuscle={selectedMuscle}
          onSelectMuscle={setSelectedMuscle}
        />

        {/* Quick Muscle Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {ALL_MUSCLE_IDS.map((m) => {
            const isSelected = selectedMuscle === m;
            const isDone = completedMuscles.includes(m);
            return (
              <button
                key={m}
                type="button"
                onClick={() => setSelectedMuscle(m)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold border transition ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400'
                    : isDone
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                      : 'bg-slate-800/70 text-slate-300 border-slate-700/70 hover:border-slate-600'
                }`}
              >
                {isDone && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                {MUSCLES[m].nameAr}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Muscle Breakdown */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-300 mb-0.5">
              <Sparkles className="w-3.5 h-3.5" />
              {muscleInfo.regionAr}
            </div>
            <h3 className="text-base font-extrabold text-white">{muscleInfo.nameAr}</h3>
            <p className="text-[11px] text-slate-400">{muscleInfo.nameEn}</p>
          </div>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 rounded-xl p-2.5 border border-slate-800/70">
          {muscleInfo.roleAr}
        </p>

        <div className="space-y-2 pt-1">
          <h4 className="text-xs font-extrabold text-slate-200">
            التمارين التي تستهدف هذه العضلة ({exercisesForSelected.length})
          </h4>
          {exercisesForSelected.map(({ dayIndex, dayNameAr, accentColor, exercise, isPrimary }) => (
            <div
              key={`${dayIndex}-${exercise.id}`}
              className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition"
            >
              <button
                type="button"
                onClick={() => onOpenExercise(exercise, accentColor)}
                className="flex-1 text-right min-w-0"
              >
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      isPrimary
                        ? 'bg-rose-500/15 text-rose-300'
                        : 'bg-amber-500/15 text-amber-300'
                    }`}
                  >
                    {isPrimary ? 'استهداف رئيسي' : 'عضلة مساعدة'}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">يوم {dayNameAr}</span>
                </div>
                <p className="text-xs font-extrabold text-white truncate">{exercise.nameAr}</p>
              </button>
              <button
                type="button"
                onClick={() => onJumpToDay(dayIndex)}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white shrink-0"
                title={`الانتقال إلى يوم ${dayNameAr}`}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
