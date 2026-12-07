import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  CheckCircle2,
  Circle,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Award,
  AlertTriangle,
  Dumbbell,
  Home,
} from 'lucide-react';
import { EquipmentMode, Exercise } from '../types';
import { MUSCLES } from '../data/workouts';
import { ExerciseAnimation } from './ExerciseAnimation';
import { MuscleBodyMap } from './MuscleBodyMap';

interface ExerciseDetailModalProps {
  exercise: Exercise;
  accentColor: string;
  isCompleted: boolean;
  equipmentMode: EquipmentMode;
  onToggleComplete: (id: string) => void;
  onClose: () => void;
}

export const ExerciseDetailModal: React.FC<ExerciseDetailModalProps> = ({
  exercise,
  accentColor,
  isCompleted,
  equipmentMode,
  onToggleComplete,
  onClose,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(exercise.restSeconds);
  const [timerRunning, setTimerRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    setSecondsLeft(exercise.restSeconds);
    setTimerRunning(false);
  }, [exercise.id, exercise.restSeconds]);

  useEffect(() => {
    if (!timerRunning) {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          try {
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = 880;
            gain.gain.value = 0.08;
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.25);
          } catch {
            // AudioContext may be blocked without user gesture
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [timerRunning]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[92dvh] flex flex-col bg-slate-900 border border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 px-4 py-3.5 border-b border-slate-800 bg-slate-900/95">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                <Award className="w-3 h-3" />
                معتمد: {exercise.sourceOrg}
              </span>
              <span className="text-[10px] font-semibold text-slate-400">
                {exercise.difficultyAr}
              </span>
            </div>
            <h2 className="text-base font-extrabold text-white leading-snug">{exercise.nameAr}</h2>
            <p className="text-[11px] text-slate-400 font-medium">{exercise.nameEn}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 shrink-0"
            aria-label="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* 1. Animated Anatomical Exercise GIF */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-extrabold text-slate-200">
                1. صورة متحركة لتوضيح التكنيك والعضلة
              </h3>
              <span className="text-[11px] font-bold text-slate-400">
                {exercise.sets} × {exercise.reps}
              </span>
            </div>
            <ExerciseAnimation
              exerciseId={exercise.id}
              exerciseNameAr={exercise.nameAr}
              animation={exercise.animation}
              accentColor={accentColor}
            />
          </div>

          {/* 2. Animated Target Muscle Map */}
          <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-3.5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-extrabold text-slate-200">
                2. العضلات المستفيدة (توهج تفاعلي)
              </h3>
              <div className="flex items-center gap-3 text-[10px] font-bold">
                <span className="inline-flex items-center gap-1 text-rose-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                  رئيسية
                </span>
                <span className="inline-flex items-center gap-1 text-amber-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  مساعدة
                </span>
              </div>
            </div>

            <MuscleBodyMap
              primaryMuscles={exercise.primaryMuscles}
              secondaryMuscles={exercise.secondaryMuscles}
              compact
            />

            <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {exercise.primaryMuscles.map((m) => (
                  <span
                    key={m}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30"
                  >
                    رئيسية: {MUSCLES[m].nameAr}
                  </span>
                ))}
                {exercise.secondaryMuscles.map((m) => (
                  <span
                    key={m}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/25"
                  >
                    مساعدة: {MUSCLES[m].nameAr}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Built-in Rest Timer */}
          <div className="rounded-2xl bg-slate-800/60 border border-slate-700/70 p-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-300 flex items-center justify-center">
                <Timer className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">مؤقت الراحة بين المجموعات</p>
                <p className="text-[11px] text-slate-400">
                  الموصى به: {exercise.restSeconds} ثانية
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`font-mono text-base font-extrabold min-w-[46px] text-center ${
                  secondsLeft === 0 ? 'text-emerald-400' : 'text-white'
                }`}
              >
                {formatTime(secondsLeft)}
              </span>
              <button
                type="button"
                onClick={() => {
                  if (secondsLeft === 0) setSecondsLeft(exercise.restSeconds);
                  setTimerRunning((r) => !r);
                }}
                className="p-2 rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition"
                aria-label={timerRunning ? 'إيقاف المؤقت' : 'بدء المؤقت'}
              >
                {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(exercise.restSeconds);
                }}
                className="p-2 rounded-xl bg-slate-700 text-slate-200 hover:bg-slate-600 transition"
                aria-label="إعادة ضبط"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 4. Equipment Options */}
          <div className="grid grid-cols-1 gap-2">
            <div
              className={`rounded-xl p-3 border ${
                equipmentMode === 'home'
                  ? 'bg-emerald-500/10 border-emerald-500/40'
                  : 'bg-slate-800/40 border-slate-800'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 mb-1">
                <Home className="w-3.5 h-3.5" />
                خيار المنزل (بدون أجهزة)
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{exercise.homeAlternativeAr}</p>
            </div>
            {equipmentMode === 'all' && (
              <div className="rounded-xl p-3 bg-slate-800/40 border border-slate-800">
                <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-300 mb-1">
                  <Dumbbell className="w-3.5 h-3.5" />
                  خيار النادي / الدمبل
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{exercise.gymVariantAr}</p>
              </div>
            )}
          </div>

          {/* 5. Scientific Rationale */}
          <div className="rounded-2xl bg-emerald-950/30 border border-emerald-800/40 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-300 mb-1">
              <Award className="w-4 h-4" />
              الاعتماد العلمي — {exercise.sourceFullAr}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{exercise.scientificNoteAr}</p>
          </div>

          {/* 6. Execution Steps */}
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold text-slate-200">خطوات الأداء الصحيح</h3>
            <ol className="space-y-2">
              {exercise.stepsAr.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs text-slate-300 bg-slate-800/40 rounded-xl p-2.5"
                >
                  <span className="w-5 h-5 rounded-full bg-slate-700 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* 7. Common Mistakes */}
          <div className="rounded-2xl bg-rose-950/25 border border-rose-800/40 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-rose-300">
              <AlertTriangle className="w-4 h-4" />
              أخطاء شائعة تجنبها
            </div>
            <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
              {exercise.mistakesAr.map((m, idx) => (
                <li key={idx} className="leading-relaxed">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="p-3.5 border-t border-slate-800 bg-slate-900">
          <button
            type="button"
            onClick={() => onToggleComplete(exercise.id)}
            className={`w-full py-3 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-5 h-5" />
                تم إنجاز التمرين (اضغط للإلغاء)
              </>
            ) : (
              <>
                <Circle className="w-5 h-5" />
                تحديد التمرين كمكتمل
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
