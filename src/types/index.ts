// MBTI Type
export type MBTIType =
  | 'INTJ' | 'INTP' | 'ENTJ' | 'ENTP'
  | 'INFJ' | 'INFP' | 'ENFJ' | 'ENFP'
  | 'ISTJ' | 'ISFJ' | 'ESTJ' | 'ESFJ'
  | 'ISTP' | 'ISFP' | 'ESTP' | 'ESFP';

// Love Type (16 types)
export type LoveType =
  | 'LCRO' | 'LCRE' | 'LCPO' | 'LCPE'
  | 'LARO' | 'LARE' | 'LAPO' | 'LAPE'
  | 'FCRO' | 'FCRE' | 'FCPO' | 'FCPE'
  | 'FARO' | 'FARE' | 'FAPO' | 'FAPE';

// Category
export type MBTICategory = '分析家' | '外交官' | '番人' | '探検家';

// MBTI Type Info
export interface MBTITypeInfo {
  code: MBTIType;
  name: string;
  category: MBTICategory;
}

// Love Type Info
export interface LoveTypeInfo {
  code: LoveType;
  name: string;
  description: string;
}

// Personality Analysis
export interface PersonalityAnalysis {
  title: string;
  description: string;
}

// Work View
export interface WorkView {
  title: string;
  description: string;
  strengths: string[];
  challenges: string[];
}

// Love View
export interface LoveView {
  title: string;
  description: string;
  strengths: string[];
  challenges: string[];
}

// MBTI Love Combination
export interface MBTILoveCombination {
  mbtiType: MBTIType;
  loveType: LoveType;
  personality: PersonalityAnalysis;
  workView: WorkView;
  loveView: LoveView;
}

// Data Structure
export interface MBTILoveData {
  combinations: {
    [key: string]: MBTILoveCombination;
  };
  mbtiTypes: MBTITypeInfo[];
  loveTypes: LoveTypeInfo[];
}
