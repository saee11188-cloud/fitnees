import React from 'react';
import { MuscleId } from '../types';
import { MUSCLES } from '../data/workouts';

interface MuscleBodyMapProps {
  primaryMuscles?: MuscleId[];
  secondaryMuscles?: MuscleId[];
  coveredMuscles?: MuscleId[];
  selectedMuscle?: MuscleId | null;
  onSelectMuscle?: (muscle: MuscleId) => void;
  compact?: boolean;
  showLabels?: boolean;
}

export const MuscleBodyMap: React.FC<MuscleBodyMapProps> = ({
  primaryMuscles = [],
  secondaryMuscles = [],
  coveredMuscles = [],
  selectedMuscle = null,
  onSelectMuscle,
  compact = false,
  showLabels = true,
}) => {
  const getMuscleState = (id: MuscleId) => {
    if (selectedMuscle === id) return 'selected';
    if (primaryMuscles.includes(id)) return 'primary';
    if (secondaryMuscles.includes(id)) return 'secondary';
    if (coveredMuscles.includes(id)) return 'covered';
    return 'idle';
  };

  const getMuscleProps = (id: MuscleId) => {
    const state = getMuscleState(id);
    const interactive = Boolean(onSelectMuscle);
    let className = 'muscle-region';
    if (state === 'primary') className += ' muscle-primary';
    else if (state === 'secondary') className += ' muscle-secondary';
    else if (state === 'selected') className += ' muscle-selected';
    else if (state === 'covered') className += ' muscle-covered';
    else className += ' muscle-idle';

    if (interactive) className += ' muscle-interactive';

    return {
      className,
      onClick: interactive ? () => onSelectMuscle?.(id) : undefined,
      role: interactive ? 'button' : undefined,
      'aria-label': MUSCLES[id].nameAr,
    };
  };

  const heightClass = compact ? 'h-48' : 'h-64';

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 gap-3 items-center justify-items-center">
        {/* FRONT VIEW */}
        <div className="flex flex-col items-center w-full">
          <svg
            viewBox="0 0 200 380"
            className={`${heightClass} w-auto max-w-full drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]`}
            aria-label="خريطة العضلات الأمامية"
          >
            <defs>
              <linearGradient id="bodyBaseFront" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <filter id="glowPrimary" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Human Silhouette Front */}
            <g fill="url(#bodyBaseFront)" stroke="#334155" strokeWidth="1.5">
              {/* Head & Neck */}
              <ellipse cx="100" cy="30" rx="17" ry="21" />
              <path d="M90 49 L110 49 L114 63 L86 63 Z" />
              {/* Torso & Pelvis */}
              <path d="M58 72 C70 60 130 60 142 72 L134 155 L129 195 L100 212 L71 195 L66 155 Z" />
              {/* Left & Right Arms */}
              <path d="M58 73 L43 96 L33 142 L24 185 L35 190 L47 148 L56 108 Z" />
              <path d="M142 73 L157 96 L167 142 L176 185 L165 190 L153 148 L144 108 Z" />
              {/* Left & Right Legs */}
              <path d="M71 195 L63 268 L69 348 L84 352 L92 272 L98 212 Z" />
              <path d="M129 195 L137 268 L131 348 L116 352 L108 272 L102 212 Z" />
            </g>

            {/* Traps collar hint */}
            <path d="M74 63 L90 54 L90 65 Z M126 63 L110 54 L110 65 Z" {...getMuscleProps('traps')} />

            {/* Chest (Pectoralis Major) */}
            <g {...getMuscleProps('chest')}>
              <path d="M67 76 C78 72 95 75 98 83 L98 108 C86 112 72 108 66 96 Z" />
              <path d="M133 76 C122 72 105 75 102 83 L102 108 C114 112 128 108 134 96 Z" />
            </g>

            {/* Front Delts */}
            <g {...getMuscleProps('front_delts')}>
              <path d="M56 72 C64 68 70 74 68 88 L56 92 C52 84 52 76 56 72 Z" />
              <path d="M144 72 C136 68 130 74 132 88 L144 92 C148 84 148 76 144 72 Z" />
            </g>

            {/* Side Delts */}
            <g {...getMuscleProps('side_delts')}>
              <path d="M48 80 C52 72 57 74 56 92 L45 96 C44 88 45 83 48 80 Z" />
              <path d="M152 80 C148 72 143 74 144 92 L155 96 C156 88 155 83 152 80 Z" />
            </g>

            {/* Biceps */}
            <g {...getMuscleProps('biceps')}>
              <path d="M45 99 L55 101 L50 134 L39 131 Z" />
              <path d="M155 99 L145 101 L150 134 L161 131 Z" />
            </g>

            {/* Forearms Front */}
            <g {...getMuscleProps('forearms')}>
              <path d="M38 136 L49 139 L37 177 L28 174 Z" />
              <path d="M162 136 L151 139 L163 177 L172 174 Z" />
            </g>

            {/* Abs (Rectus Abdominis 6-pack segments) */}
            <g {...getMuscleProps('abs')}>
              <rect x="87" y="114" width="11" height="14" rx="3" />
              <rect x="102" y="114" width="11" height="14" rx="3" />
              <rect x="87" y="131" width="11" height="14" rx="3" />
              <rect x="102" y="131" width="11" height="14" rx="3" />
              <rect x="88" y="148" width="10" height="15" rx="3" />
              <rect x="102" y="148" width="10" height="15" rx="3" />
              <path d="M90 166 L99 166 L99 186 L92 182 Z" />
              <path d="M110 166 L101 166 L101 186 L108 182 Z" />
            </g>

            {/* Obliques */}
            <g {...getMuscleProps('obliques')}>
              <path d="M68 114 L83 118 L84 166 L72 162 Z" />
              <path d="M132 114 L117 118 L116 166 L128 162 Z" />
            </g>

            {/* Quads */}
            <g {...getMuscleProps('quads')}>
              <path d="M72 200 L94 210 L90 272 L70 268 C67 244 68 220 72 200 Z" />
              <path d="M128 200 L106 210 L110 272 L130 268 C133 244 132 220 128 200 Z" />
            </g>

            {/* Calves Front hint */}
            <g {...getMuscleProps('calves')}>
              <path d="M69 286 L83 288 L80 332 L70 330 Z" />
              <path d="M131 286 L117 288 L120 332 L130 330 Z" />
            </g>
          </svg>
          {showLabels && (
            <span className="mt-1.5 text-[11px] font-bold text-slate-400 tracking-wide">
              المنظور الأمامي
            </span>
          )}
        </div>

        {/* BACK VIEW */}
        <div className="flex flex-col items-center w-full">
          <svg
            viewBox="0 0 200 380"
            className={`${heightClass} w-auto max-w-full drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]`}
            aria-label="خريطة العضلات الخلفية"
          >
            <defs>
              <linearGradient id="bodyBaseBack" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            {/* Human Silhouette Back */}
            <g fill="url(#bodyBaseBack)" stroke="#334155" strokeWidth="1.5">
              <ellipse cx="100" cy="30" rx="17" ry="21" />
              <path d="M89 49 L111 49 L115 63 L85 63 Z" />
              <path d="M57 72 C70 60 130 60 143 72 L135 155 L130 198 L100 206 L70 198 L65 155 Z" />
              <path d="M57 73 L43 96 L33 142 L24 185 L35 190 L47 148 L56 108 Z" />
              <path d="M143 73 L157 96 L167 142 L176 185 L165 190 L153 148 L144 108 Z" />
              <path d="M70 198 L63 268 L69 348 L84 352 L93 272 L98 206 Z" />
              <path d="M130 198 L137 268 L131 348 L116 352 L107 272 L102 206 Z" />
            </g>

            {/* Traps & Rhomboids */}
            <g {...getMuscleProps('traps')}>
              <path d="M86 58 L100 55 L114 58 L124 76 L100 118 L76 76 Z" />
            </g>

            {/* Rear Delts */}
            <g {...getMuscleProps('rear_delts')}>
              <path d="M56 72 C64 70 72 76 70 90 L55 92 C52 84 53 76 56 72 Z" />
              <path d="M144 72 C136 70 128 76 130 90 L145 92 C148 84 147 76 144 72 Z" />
            </g>

            {/* Side Delts Back */}
            <g {...getMuscleProps('side_delts')}>
              <path d="M48 80 C52 72 57 74 56 92 L45 96 C44 88 45 83 48 80 Z" />
              <path d="M152 80 C148 72 143 74 144 92 L155 96 C156 88 155 83 152 80 Z" />
            </g>

            {/* Lats (Latissimus Dorsi) */}
            <g {...getMuscleProps('lats')}>
              <path d="M70 94 L94 116 L88 155 L68 140 C64 124 65 107 70 94 Z" />
              <path d="M130 94 L106 116 L112 155 L132 140 C136 124 135 107 130 94 Z" />
            </g>

            {/* Lower Back (Erector Spinae) */}
            <g {...getMuscleProps('lower_back')}>
              <path d="M88 124 L98 124 L97 166 L85 162 Z" />
              <path d="M112 124 L102 124 L103 166 L115 162 Z" />
            </g>

            {/* Triceps */}
            <g {...getMuscleProps('triceps')}>
              <path d="M44 98 L55 101 L50 135 L38 131 Z" />
              <path d="M156 98 L145 101 L150 135 L162 131 Z" />
            </g>

            {/* Forearms Back */}
            <g {...getMuscleProps('forearms')}>
              <path d="M38 136 L49 139 L37 177 L28 174 Z" />
              <path d="M162 136 L151 139 L163 177 L172 174 Z" />
            </g>

            {/* Glutes */}
            <g {...getMuscleProps('glutes')}>
              <path d="M70 166 L98 170 L98 206 C84 210 70 202 68 186 Z" />
              <path d="M130 166 L102 170 L102 206 C116 210 130 202 132 186 Z" />
            </g>

            {/* Hamstrings */}
            <g {...getMuscleProps('hamstrings')}>
              <path d="M71 210 L94 212 L90 270 L68 266 Z" />
              <path d="M129 210 L106 212 L110 270 L132 266 Z" />
            </g>

            {/* Calves Back */}
            <g {...getMuscleProps('calves')}>
              <path d="M69 278 C77 274 87 278 88 298 L82 334 L71 332 C67 312 66 292 69 278 Z" />
              <path d="M131 278 C123 274 113 278 112 298 L118 334 L129 332 C133 312 134 292 131 278 Z" />
            </g>
          </svg>
          {showLabels && (
            <span className="mt-1.5 text-[11px] font-bold text-slate-400 tracking-wide">
              المنظور الخلفي
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
