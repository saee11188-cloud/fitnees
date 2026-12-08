import React from 'react';
import { Flame } from 'lucide-react';
import { AnimationType } from '../types';

interface ExerciseAnimationProps {
  exerciseId: string;
  exerciseNameAr?: string;
  animation: AnimationType;
  accentColor?: string;
  compact?: boolean;
}

const EXERCISE_CUES: Record<AnimationType, { tip: string; breathe: string }> = {
  pushup: {
    tip: 'الجسم في خط مستقيم، والمرفقان للخلف بزاوية 45° مع دفع الأرض بقوة',
    breathe: 'شهيق ↓ • زفير ↑',
  },
  incline_press: {
    tip: 'مقعد مائل 35°، ادفع الدمبل للأعلى فوق أعلى الصدر بتحكم وتوازن',
    breathe: 'شهيق ↓ • زفير ↑',
  },
  chest_fly: {
    tip: 'ثني طفيف وثابت بالمرفقين، افتح للجانبين لإطالة الصدر ثم ضم بقوس واسع',
    breathe: 'شهيق ↓ • زفير ↑',
  },
  tricep_dip: {
    tip: 'الظهر قريب من المقعد، انزل حتى زاوية 90° ثم ادفع بعصر الترايسبس',
    breathe: 'شهيق ↓ • زفير ↑',
  },
  overhead_tricep: {
    tip: 'ثبّت المرفقين بجانب الرأس وأنزل الوزن خلف الرأس ثم افرد للأعلى',
    breathe: 'شهيق ↓ • زفير ↑',
  },
  squat: {
    tip: 'ادفع الورك للخلف مع استقامة الظهر حتى يوازي الفخذان الأرض ثم ادفع بالكعبين',
    breathe: 'شهيق ↓ • زفير ↑',
  },
  romanian_deadlift: {
    tip: 'ظهر مستقيم تماماً، ادفع الورك للخلف وأنزل الوزن بمحاذاة الساقين',
    breathe: 'شهيق ↓ • زفير ↑',
  },
  lunge: {
    tip: 'اخطُ للخلف واهبط عمودياً بزاوية 90° للركبتين مع بقاء الجذع منتصباً',
    breathe: 'شهيق ↓ • زفير ↑',
  },
  glute_bridge: {
    tip: 'اضغط بالكعبين وارفع الحوض للأعلى بعصر الألوية في قمة الحركة',
    breathe: 'زفير ↑ • شهيق ↓',
  },
  calf_raise: {
    tip: 'اهبط بالكعبين ببطء للإطالة الكاملة ثم ارتفع على أطراف الأصابع بثبات',
    breathe: 'زفير ↑ • شهيق ↓',
  },
  bent_row: {
    tip: 'انحنِ بزاوية 45° مع استقامة الظهر واسحب المرفقين نحو الخصر وضم لوحي الكتف',
    breathe: 'زفير ↑ • شهيق ↓',
  },
  lat_pull: {
    tip: 'افرد الذراعين للأعلى ثم اسحب البار نحو أعلى الصدر بإنزال المرفقين للجانبين',
    breathe: 'زفير ↓ • شهيق ↑',
  },
  superman: {
    tip: 'تحكم بطيء في الرفع والنزول مع شد أسفل الظهر والألوية وحماية الرقبة',
    breathe: 'زفير ↑ • شهيق ↓',
  },
  bicep_curl: {
    tip: 'ثبّت المرفقين بجانب الجذع وارفع بالتدوير للأعلى مع نزول بطيء متحكم به',
    breathe: 'زفير ↑ • شهيق ↓',
  },
  hammer_curl: {
    tip: 'قبضة محايدة (الإبهام للأعلى) مع ثبات المرفق والمعصم دون تأرجح الجذع',
    breathe: 'زفير ↑ • شهيق ↓',
  },
  shoulder_press: {
    tip: 'شد البطن والألوية لمنع تقوس الظهر وادفع الوزن عمودياً فوق الرأس',
    breathe: 'زفير ↑ • شهيق ↓',
  },
  lateral_raise: {
    tip: 'ثني بسيط بالمرفقين، ارفع للجانبين حتى مستوى الكتف فقط دون رفع الأكتاف للأذنين',
    breathe: 'زفير ↑ • شهيق ↓',
  },
  reverse_fly: {
    tip: 'ظهر مستقيم ومنحنٍ للأمام، افتح الذراعين للجانبين لعصر الكتف الخلفي والترابيس',
    breathe: 'زفير ↑ • شهيق ↓',
  },
  plank: {
    tip: 'خط مستقيم من الرأس للكعبين مع شد عضلات البطن والألوية وتنفس منتظم',
    breathe: 'تنفس منتظم',
  },
  bicycle_crunch: {
    tip: 'تدوير الجذع ببطء لملامسة الكوع للركبة المعاكسة دون شد الرقبة باليدين',
    breathe: 'زفير ↻ • شهيق ↺',
  },
};

export const ExerciseAnimation: React.FC<ExerciseAnimationProps> = ({
  exerciseId,
  exerciseNameAr = 'أداء التمرين',
  animation,
  compact = false,
}) => {
  const cue = EXERCISE_CUES[animation];
  const gifSrc = `${import.meta.env.BASE_URL}gifs/${exerciseId}.gif`;

  return (
    <div className="relative rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-md">
      {/* Animated Anatomical GIF Stage */}
      <div
        className={`relative w-full ${compact ? 'h-52' : 'h-64'} bg-white flex items-center justify-center overflow-hidden`}
      >
        <img
          src={gifSrc}
          alt={`صورة متحركة لتوضيح تكنيك ${exerciseNameAr}`}
          loading="lazy"
          className="h-full w-full object-contain p-1.5"
        />

        {/* Top-Right Muscle Legend Badge */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-700/70 shadow">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          <span className="text-[10px] font-extrabold text-white">
            اللون الأحمر = العضلة المستفيدة
          </span>
        </div>

        {/* Top-Left Breathing Badge */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-1 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-700/70 text-[10px] font-black text-cyan-300 shadow">
          <Flame className="w-3 h-3 text-rose-400" />
          {cue.breathe}
        </div>
      </div>

      {/* Technique Guidance Strip */}
      <div className="px-3 py-2 bg-slate-900/90 border-t border-slate-800 text-[11px] font-semibold text-slate-200 leading-snug text-center">
        {cue.tip}
      </div>
    </div>
  );
};
