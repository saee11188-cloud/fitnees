export type MuscleId =
  | 'chest'
  | 'front_delts'
  | 'side_delts'
  | 'rear_delts'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'abs'
  | 'obliques'
  | 'traps'
  | 'lats'
  | 'lower_back'
  | 'glutes'
  | 'quads'
  | 'hamstrings'
  | 'calves';

export interface MuscleInfo {
  id: MuscleId;
  nameAr: string;
  nameEn: string;
  regionAr: string;
  view: 'front' | 'back' | 'both';
  roleAr: string;
}

export type AnimationType =
  | 'pushup'
  | 'incline_press'
  | 'chest_fly'
  | 'tricep_dip'
  | 'overhead_tricep'
  | 'squat'
  | 'romanian_deadlift'
  | 'lunge'
  | 'glute_bridge'
  | 'calf_raise'
  | 'bent_row'
  | 'lat_pull'
  | 'superman'
  | 'bicep_curl'
  | 'hammer_curl'
  | 'shoulder_press'
  | 'lateral_raise'
  | 'reverse_fly'
  | 'plank'
  | 'bicycle_crunch';

export type EquipmentMode = 'all' | 'home';

export interface Exercise {
  id: string;
  nameAr: string;
  nameEn: string;
  homeAlternativeAr: string;
  gymVariantAr: string;
  animation: AnimationType;
  primaryMuscles: MuscleId[];
  secondaryMuscles: MuscleId[];
  sets: string;
  reps: string;
  restSeconds: number;
  difficultyAr: 'مبتدئ - متوسط' | 'متوسط' | 'مناسب للجميع';
  sourceOrg: 'ACSM' | 'NSCA' | 'ACE' | 'NASM';
  sourceFullAr: string;
  scientificNoteAr: string;
  stepsAr: string[];
  mistakesAr: string[];
}

export interface DayPlan {
  dayIndex: number; // 0 = Sunday ... 6 = Saturday (matches JS Date.getDay())
  dayNameAr: string;
  dayShortAr: string;
  isRestDay: boolean;
  titleAr: string;
  subtitleAr: string;
  focusBadgeAr: string;
  accentColor: string;
  estimatedMinutes: number;
  scientificRationaleAr: string;
  exercises: Exercise[];
  restTipsAr?: {
    title: string;
    detail: string;
  }[];
}

export interface SourceReference {
  org: 'ACSM' | 'NSCA' | 'ACE' | 'NASM';
  fullNameEn: string;
  fullNameAr: string;
  roleInPlanAr: string;
  keyPrincipleAr: string;
}
