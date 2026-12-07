import React from 'react';
import {
  Award,
  RotateCcw,
  Home,
  Dumbbell,
  Smartphone,
  ShieldCheck,
  CalendarCheck,
} from 'lucide-react';
import { EquipmentMode } from '../types';
import { ACCREDITED_SOURCES, WEEKLY_PLAN } from '../data/workouts';

interface SourcesAndProgressViewProps {
  completedIds: string[];
  equipmentMode: EquipmentMode;
  onChangeEquipmentMode: (mode: EquipmentMode) => void;
  onResetWeek: () => void;
}

export const SourcesAndProgressView: React.FC<SourcesAndProgressViewProps> = ({
  completedIds,
  equipmentMode,
  onChangeEquipmentMode,
  onResetWeek,
}) => {
  const trainingDays = WEEKLY_PLAN.filter((d) => !d.isRestDay);
  const totalExercises = trainingDays.reduce((acc, d) => acc + d.exercises.length, 0);
  const completedCount = completedIds.length;
  const completedDaysCount = trainingDays.filter(
    (d) => d.exercises.length > 0 && d.exercises.every((ex) => completedIds.includes(ex.id))
  ).length;
  const pct = totalExercises > 0 ? Math.round((completedCount / totalExercises) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Weekly Progress Card */}
      <div className="rounded-3xl bg-gradient-to-br from-emerald-950/60 via-slate-900 to-slate-900 border border-emerald-500/30 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">تقدمك هذا الأسبوع</h2>
              <p className="text-xs text-slate-400">
                4 أيام تدريب شاملة • 3 أيام إجازة (الخميس–السبت)
              </p>
            </div>
          </div>
          <span className="text-lg font-black text-emerald-400">{pct}%</span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-l from-emerald-400 to-cyan-400 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-2.5">
            <p className="text-lg font-black text-white">
              {completedCount} / {totalExercises}
            </p>
            <p className="text-[11px] text-slate-400">تمرين منجز</p>
          </div>
          <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-2.5">
            <p className="text-lg font-black text-white">{completedDaysCount} / 4</p>
            <p className="text-[11px] text-slate-400">أيام تدريبية مكتملة</p>
          </div>
        </div>

        {completedCount > 0 && (
          <button
            type="button"
            onClick={onResetWeek}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            تصفير تقدم الأسبوع وبدء أسبوع جديد
          </button>
        )}
      </div>

      {/* Equipment Preference */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 space-y-2.5">
        <h3 className="text-sm font-extrabold text-white">بيئة التمرين المفضلة</h3>
        <p className="text-xs text-slate-400">
          كل تمرين يتضمن بديلاً منزلياً معتمداً بدون أجهزة وخياراً بالدمبل أو النادي.
        </p>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => onChangeEquipmentMode('all')}
            className={`p-3 rounded-2xl border text-right transition ${
              equipmentMode === 'all'
                ? 'bg-cyan-500/15 border-cyan-400 text-white'
                : 'bg-slate-950/60 border-slate-800 text-slate-400'
            }`}
          >
            <Dumbbell className="w-4 h-4 text-cyan-300 mb-1" />
            <p className="text-xs font-extrabold">شامل (منزل + نادي)</p>
            <p className="text-[10px] text-slate-400 mt-0.5">عرض الخيارين معاً</p>
          </button>
          <button
            type="button"
            onClick={() => onChangeEquipmentMode('home')}
            className={`p-3 rounded-2xl border text-right transition ${
              equipmentMode === 'home'
                ? 'bg-emerald-500/15 border-emerald-400 text-white'
                : 'bg-slate-950/60 border-slate-800 text-slate-400'
            }`}
          >
            <Home className="w-4 h-4 text-emerald-300 mb-1" />
            <p className="text-xs font-extrabold">منزلي بدون أجهزة</p>
            <p className="text-[10px] text-slate-400 mt-0.5">بوزن الجسم فقط</p>
          </button>
        </div>
      </div>

      {/* Accredited Sources */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <div>
            <h3 className="text-sm font-extrabold text-white">المصادر الرياضية المعتمدة</h3>
            <p className="text-[11px] text-slate-400">
              صُمم هذا البرنامج بناءً على توصيات أرفع الهيئات العلمية العالمية
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {ACCREDITED_SOURCES.map((src) => (
            <div
              key={src.org}
              className="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-3 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-white">{src.fullNameAr}</span>
                <span className="px-2 py-0.5 rounded-lg text-[10px] font-black bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {src.org}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">{src.fullNameEn}</p>
              <p className="text-xs text-emerald-300/95 font-semibold">{src.roleInPlanAr}</p>
              <p className="text-[11px] text-slate-300 leading-relaxed">{src.keyPrincipleAr}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Install on Mobile PWA Tip */}
      <div className="rounded-3xl bg-slate-900/70 border border-slate-800 p-4 space-y-2">
        <div className="flex items-center gap-2 text-xs font-extrabold text-cyan-300">
          <Smartphone className="w-4 h-4" />
          تثبيت التطبيق على جوالك (iPhone / Android)
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          يدعم التطبيق العمل كتطبيق جوال مستقل (PWA): في آيفون افتح القائمة في Safari ثم اختر{' '}
          <span className="text-white font-bold">إضافة إلى الشاشة الرئيسية</span>، وفي أندرويد اختر{' '}
          <span className="text-white font-bold">تثبيت التطبيق</span> من متصفح Chrome.
        </p>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          يعمل دون اتصال بالإنترنت بعد التحميل الأول ويحفظ تقدمك تلقائياً.
        </div>
      </div>
    </div>
  );
};
